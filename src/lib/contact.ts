import { EMAILJS_CONFIG } from "@/constants/site";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactMessage;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Devuelve los campos inválidos (vacíos o con correo mal formado). */
export function validateContactMessage(values: ContactMessage): ContactField[] {
  const invalid: ContactField[] = [];
  if (!values.name.trim()) invalid.push("name");
  if (!EMAIL_PATTERN.test(values.email.trim())) invalid.push("email");
  if (!values.message.trim()) invalid.push("message");
  return invalid;
}

/** Envía el mensaje con EmailJS. Se importa bajo demanda para no cargarlo al inicio. */
export async function sendContactMessage(values: ContactMessage): Promise<void> {
  const { send } = await import("@emailjs/browser");
  const email = values.email.trim();

  await send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    {
      from_name: values.name.trim(),
      from_email: email,
      reply_to: email,
      message: values.message.trim(),
      to_name: EMAILJS_CONFIG.recipientName,
    },
    { publicKey: EMAILJS_CONFIG.publicKey },
  );
}
