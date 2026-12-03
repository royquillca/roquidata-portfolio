import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// Local request protection, not a CAPTCHA. Determined bots can still load a form.
export function createFormGuard(secret?: string, now: () => number = Date.now) {
  if (!secret) return undefined;
  const consumed = new Map<string, number>();
  const sign = (value: string) => createHmac("sha256", secret).update(`contact-form:${value}`).digest("base64url");
  return {
    issue(hostname: string) {
      const issuedAt = now();
      const payload = Buffer.from(JSON.stringify({ issuedAt, hostname, nonce: randomBytes(16).toString("hex") })).toString("base64url");
      return { token: `${payload}.${sign(payload)}`, readyAt: issuedAt + 3000, expiresAt: issuedAt + 30 * 60_000 };
    },
    async verify(token: string, hostname: string) {
      try {
        const [payload, signature, extra] = token.split(".");
        if (!payload || !signature || extra !== undefined) return false;
        const expected = Buffer.from(sign(payload));
        const actual = Buffer.from(signature);
        if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
        const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
        const time = now();
        if (!Number.isFinite(data.issuedAt) || data.hostname !== hostname || time - data.issuedAt < 3000 || time - data.issuedAt > 30 * 60_000) return false;
        for (const [key, expiry] of consumed) if (expiry <= time) consumed.delete(key);
        if (consumed.has(signature) || consumed.size >= 2000) return false;
        consumed.set(signature, data.issuedAt + 30 * 60_000);
        return true;
      } catch { return false; }
    },
  };
}
