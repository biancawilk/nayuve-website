/**
 * Sends the contact form to our own endpoint, /api/contact (src/pages/api/contact.ts),
 * which emails it to the foundation through Resend.
 */
export interface ContactMessage {
  nombre: string;
  email: string;
  telefono: string;
  /** volunteer | donate | other */
  motivo: string;
  mensaje: string;
  lang: 'es' | 'en';
  /** Hidden anti-spam field; must stay empty */
  website: string;
}

export async function sendContactMessage(msg: ContactMessage): Promise<void> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(msg),
  });
  if (!res.ok) throw new Error(`Contact form failed: ${res.status}`);
}
