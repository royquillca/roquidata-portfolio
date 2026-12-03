"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/locale";
type Ticket = { token: string; readyAt: number; expiresAt: number };

async function prepareSubmission(): Promise<Ticket | null> {
  try {
    const response = await fetch("/api/contact", { headers: { "X-Contact-Form": "1" }, cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return null;
    const ticket = await response.json();
    return typeof ticket.token === "string" && Number.isFinite(ticket.readyAt) && Number.isFinite(ticket.expiresAt) ? ticket : null;
  } catch { return null; }
}

export function ContactForm({ locale, allowFreelance }: { locale: Locale; allowFreelance: boolean }) {
  const [topic, setTopic] = useState("employment");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [rateLimited, setRateLimited] = useState(false);
  const ticketRequest = useRef<Promise<Ticket | null> | null>(null);
  useEffect(() => { ticketRequest.current ??= prepareSubmission(); }, []);
  const prefix = useId();
  const en = locale === "en";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setRateLimited(false);
    try {
      let ticket = await (ticketRequest.current ??= prepareSubmission());
      if (!ticket || ticket.expiresAt < Date.now() + 5000) ticket = await (ticketRequest.current = prepareSubmission());
      if (!ticket) throw new Error("Form unavailable");
      await new Promise(resolve => setTimeout(resolve, Math.min(3000, Math.max(0, ticket.readyAt - Date.now()))));
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, topic, locale, challengeToken: ticket.token }),
      });
      if (!response.ok) {
        setRateLimited(response.status === 429);
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
      setTopic("employment");
    } catch { setStatus("error"); }
    finally { ticketRequest.current = prepareSubmission(); }
  }
  return <form className="contact-form panel" onSubmit={submit}>
    <fieldset disabled={status === "sending"}>
      <legend className="sr-only">{en ? "Reason for contacting" : "Motivo de contacto"}</legend>
      <div className="contact-topic-picker">
        {(["employment", ...(allowFreelance ? ["freelance"] : [])]).map(value => <label key={value}>
          <input type="radio" name="contact-topic" value={value} checked={topic === value} onChange={() => { setTopic(value); setStatus("idle"); }} />
          <span>{value === "employment" ? (en ? "Full-time role" : "Posición en planilla") : (en ? "Freelance project" : "Proyecto freelance")}</span>
        </label>)}
      </div>
      <p className="contact-form-intro">{topic === "employment"
        ? (en ? "Tell me about the role and your team." : "Cuéntame sobre la vacante y tu equipo.")
        : (en ? "Tell me what you want to build or improve." : "Cuéntame qué necesitas construir o mejorar.")}</p>
      <div className="contact-fields">
        <label htmlFor={`${prefix}-name`}>{en ? "Your name" : "Tu nombre"}<input id={`${prefix}-name`} name="name" autoComplete="name" required maxLength={100} /></label>
        <label htmlFor={`${prefix}-email`}>{en ? "Your email" : "Tu correo"}<input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label className="contact-field-wide" htmlFor={`${prefix}-company`}>{en ? "Company (optional)" : "Empresa (opcional)"}<input id={`${prefix}-company`} name="company" autoComplete="organization" maxLength={150} /></label>
        <fieldset className="contact-specific-fields" hidden={topic !== "employment"} disabled={topic !== "employment"}>
          <legend className="sr-only">{en ? "Role details" : "Datos de la vacante"}</legend>
          <label htmlFor={`${prefix}-role`}>{en ? "Role title" : "Nombre del puesto"}<input id={`${prefix}-role`} name="role" required maxLength={150} placeholder="Data Engineer" /></label>
          <label htmlFor={`${prefix}-arrangement`}>{en ? "Work arrangement" : "Modalidad"}<select id={`${prefix}-arrangement`} name="arrangement" defaultValue="remote">
            <option value="remote">{en ? "Remote" : "Remoto"}</option><option value="hybrid">{en ? "Hybrid" : "Híbrido"}</option><option value="onsite">{en ? "On-site" : "Presencial"}</option>
          </select></label>
        </fieldset>
        <fieldset className="contact-specific-fields" hidden={topic !== "freelance"} disabled={topic !== "freelance"}>
          <legend className="sr-only">{en ? "Project details" : "Datos del proyecto"}</legend>
          <label htmlFor={`${prefix}-project`}>{en ? "Project title" : "Nombre del proyecto"}<input id={`${prefix}-project`} name="project" required maxLength={150} /></label>
          <label htmlFor={`${prefix}-budget`}>{en ? "Budget (optional)" : "Presupuesto (opcional)"}<input id={`${prefix}-budget`} name="budget" maxLength={100} placeholder={en ? "Amount and currency" : "Monto y moneda"} /></label>
        </fieldset>
        <label className="contact-field-wide" htmlFor={`${prefix}-message`}>{topic === "employment" ? (en ? "About the opportunity" : "Sobre la oportunidad") : (en ? "What do you need?" : "¿Qué necesitas?")}
          <textarea id={`${prefix}-message`} name="message" rows={4} required minLength={10} maxLength={4000} placeholder={en ? "A short description is enough to get started." : "Una breve descripción es suficiente para empezar."} />
        </label>
      </div>
      <div className="contact-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="contact-submit"><button className="button button-primary" type="submit">{status === "sending" ? (en ? "Sending…" : "Enviando…") : (en ? "Send message" : "Enviar mensaje")}</button>
        <p>{en ? "I'll reply to the email you provide." : "Te responderé al correo que indiques."}</p>
      </div>
    </fieldset>
    <div aria-live="polite" aria-atomic="true" className="contact-feedback">
      {status === "sent" && <p role="status">{en ? "Message sent. Thanks for getting in touch!" : "Mensaje enviado. ¡Gracias por contactarme!"}</p>}
      {status === "error" && <p role="alert">{rateLimited
        ? (en ? "Too many attempts. Please try again in a few minutes." : "Demasiados intentos. Vuelve a probar en unos minutos.")
        : (en ? "Could not send your message. Your details are saved in this form; please try again." : "No se pudo enviar el mensaje. Tus datos siguen en el formulario; vuelve a intentarlo.")}</p>}
    </div>
  </form>;
}
