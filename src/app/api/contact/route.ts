import { createContactHandler } from "@/lib/contact-submission";
import { showFreelance } from "@/profile";

export const runtime = "nodejs";

export const POST = createContactHandler({
  apiKey: process.env.RESEND_API_KEY,
  from: process.env.RESEND_FROM_EMAIL,
  allowFreelance: showFreelance,
});
