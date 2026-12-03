import { createContactHandler } from "@/lib/contact-submission";
import { showFreelance } from "@/profile";
import { createGmailDelivery } from "@/lib/gmail-delivery";
import { createFormGuard } from "@/lib/contact-form-guard";

export const runtime = "nodejs";
const guard = createFormGuard(process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ""));

export function GET(request: Request) {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  if (request.headers.get("x-contact-form") !== "1" || request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== url.origin)) {
    return Response.json({ error: "invalid_origin" }, { status: 403 });
  }
  if (!guard) return Response.json({ error: "unavailable" }, { status: 503 });
  return Response.json(guard.issue(url.hostname), { headers: { "Cache-Control": "no-store" } });
}

export const POST = createContactHandler({
  deliver: createGmailDelivery({ appPassword: process.env.GMAIL_APP_PASSWORD }),
  verifyChallenge: guard?.verify,
  allowFreelance: showFreelance,
});
