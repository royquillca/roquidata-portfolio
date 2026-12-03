import type { Locale } from "./locale";

export type ContactTopic = "employment" | "freelance";

const subjects = {
  es: { employment: "Oportunidad laboral · Ingeniería de datos", freelance: "Proyecto freelance · Ingeniería de datos" },
  en: { employment: "Job opportunity · Data Engineering", freelance: "Freelance project · Data Engineering" },
};

export function contactEmailLink(recipient: string, locale: Locale, topic?: ContactTopic) {
  return `mailto:${recipient}${topic ? `?subject=${encodeURIComponent(subjects[locale][topic])}` : ""}`;
}

/** Implement this contract in a server-only module when configuring a delivery provider. */
export interface ContactEmailTransport {
  send(message: {
    to: string;
    replyTo: string;
    subject: string;
    text: string;
  }): Promise<void>;
}
