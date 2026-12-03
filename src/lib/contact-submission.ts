import { createHash } from "node:crypto";

export type ContactMessage = { replyTo: string; subject: string; text: string };
type Options = {
  allowFreelance: boolean;
  deliver?: (message: ContactMessage) => Promise<boolean>;
  verifyChallenge?: (token: string, hostname: string) => Promise<boolean>;
};

export function createContactHandler(options: Options) {
  // Best-effort limit per server instance; a host-level limit can cover multiple instances.
  const attempts = new Map<string, { count: number; expires: number }>();
  const fail = (error: string, status: number) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
  return async function handle(request: Request) {
    const origin = request.headers.get("origin");
    if (!origin || origin !== new URL(request.url).origin) return fail("invalid_origin", 403);
    if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("invalid_request", 415);
    let data: Record<string, unknown>;
    try {
      const reader = request.body?.getReader();
      if (!reader) return fail("invalid_request", 400);
      const chunks: Uint8Array[] = [];
      let size = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 12_000) { await reader.cancel(); return fail("too_large", 413); }
        chunks.push(value);
      }
      const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("invalid_request", 400);
      data = parsed;
    } catch { return fail("invalid_request", 400); }
    if (typeof data.website === "string" && data.website.trim()) return Response.json({ ok: true });
    const field = (key: string, max: number, required = false, multiline = false) => {
      const raw = data[key];
      if (raw === undefined && !required) return "";
      if (typeof raw !== "string" || raw.length > max || (!multiline && /[\r\n\x00]/.test(raw))) throw new Error("invalid");
      const value = raw.trim();
      if (required && !value) throw new Error("invalid");
      return value;
    };
    let name: string, email: string, company: string, title: string, extra: string, message: string;
    const employment = data.topic === "employment";
    if (!employment && (data.topic !== "freelance" || !options.allowFreelance)) return fail("invalid_topic", 400);
    try {
      name = field("name", 100, true);
      email = field("email", 254, true);
      if (!/^[^\s@<>";,]+@[^\s@<>";,]+\.[^\s@<>";,]+$/.test(email)) throw new Error("invalid");
      company = field("company", 150);
      title = field(employment ? "role" : "project", 150, true);
      extra = field(employment ? "arrangement" : "budget", 100, employment);
      if (employment && !["remote", "hybrid", "onsite"].includes(extra)) throw new Error("invalid");
      message = field("message", 4000, true, true);
      if (message.length < 10) throw new Error("invalid");
    } catch { return fail("invalid_fields", 400); }
    if (!options.deliver || !options.verifyChallenge) return fail("unavailable", 503);
    const now = Date.now();
    for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const keys = ["all", `email:${email.toLowerCase()}`, ...(ip ? [`ip:${ip}`] : [])]
      .map(value => createHash("sha256").update(value).digest("hex"));
    if (keys.some((key, index) => (attempts.get(key)?.count ?? 0) >= (index === 0 ? 30 : 5))) return fail("rate_limited", 429);
    if (attempts.size + keys.length > 2000) return fail("unavailable", 503);
    for (const key of keys) {
      const previous = attempts.get(key);
      attempts.set(key, { count: (previous?.count ?? 0) + 1, expires: previous?.expires ?? now + 10 * 60_000 });
    }
    if (typeof data.challengeToken !== "string" || !data.challengeToken || data.challengeToken.length > 2048) return fail("verification_failed", 403);
    try {
      if (!await options.verifyChallenge(data.challengeToken, new URL(request.url).hostname)) return fail("verification_failed", 403);
    } catch { return fail("verification_failed", 403); }
    const text = [
      `Contacto: ${employment ? "Posición en planilla" : "Proyecto freelance"}`,
      `Nombre: ${name}`, `Email: ${email}`, `Empresa: ${company || "—"}`,
      `${employment ? "Puesto" : "Proyecto"}: ${title}`,
      `${employment ? "Modalidad" : "Presupuesto"}: ${extra || "—"}`, "", message,
    ].join("\n");
    try {
      const sent = await options.deliver({ replyTo: email, subject: `[${employment ? "Planilla" : "Freelance"}] ${title}`, text });
      if (!sent) return fail("delivery_failed", 502);
      return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    } catch { return fail("delivery_failed", 502); }
  };
}
