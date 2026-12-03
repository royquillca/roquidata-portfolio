import nodemailer from "nodemailer";

// Imported only by the API route. Never include the inbox in client components.
const inbox = "roquidata@gmail.com";
type Message = { replyTo: string; subject: string; text: string };
type Mail = Message & { from: { name: string; address: string }; to: string; disableFileAccess: boolean; disableUrlAccess: boolean };
type MailTransport = { sendMail: (message: Mail) => Promise<{ accepted: (string | { address: string })[]; rejected: unknown[] }> };
type Credentials = { appPassword?: string; transport?: MailTransport };

export function createGmailDelivery(credentials: Credentials) {
  const password = credentials.appPassword?.replace(/\s/g, "");
  if (!password || !/^[a-zA-Z0-9]{16}$/.test(password)) return undefined;
  const transport: MailTransport = credentials.transport ?? nodemailer.createTransport({
    host: "smtp.gmail.com", port: 465, secure: true,
    auth: { user: inbox, pass: password },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    disableFileAccess: true, disableUrlAccess: true,
    logger: false, debug: false,
  });
  return async function deliver(message: Message): Promise<boolean> {
    if (/[\r\n]/.test(message.replyTo) || !/^[^\s@<>";,]+@[^\s@<>";,]+\.[^\s@<>";,]+$/.test(message.replyTo)) return false;
    const result = await transport.sendMail({
      from: { name: "Roquidata", address: inbox }, to: inbox,
      replyTo: message.replyTo, subject: message.subject, text: message.text,
      disableFileAccess: true, disableUrlAccess: true,
    });
    return result.rejected.length === 0 && result.accepted.some(address => (typeof address === "string" ? address : address.address).toLowerCase() === inbox);
  };
}

