/**
 * Contact form backend — the same one the previous (Lovable) site uses.
 *
 * Messages are sent to the Supabase Edge Function `contact-form` in the Lovable Cloud project
 * `rifhyfmsuqceemzfiqhr`, which delivers them to the foundation. The key below is the project's
 * public "anon" key: it is meant to be visible in website code (the old site ships it the same way).
 *
 * If the Lovable project is ever deleted or its Supabase backend turned off, this stops working and
 * the form needs a new backend.
 */
const FUNCTION_URL = 'https://rifhyfmsuqceemzfiqhr.supabase.co/functions/v1/contact-form';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJpZmh5Zm1zdXFjZWVtemZpcWhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1MDA4NDEsImV4cCI6MjA4OTA3Njg0MX0.YXl2PM_3nBMBxjpf6mFL8-wWfL1YouHhZALxqpOEolw';

// The function expects the old site's Spanish values for "motivo".
const MOTIVO: Record<string, string> = { volunteer: 'voluntario', donate: 'donar', other: 'otro' };

export interface ContactMessage {
  nombre: string;
  email: string;
  telefono: string;
  motivo: string;
  mensaje: string;
}

export async function sendContactMessage(msg: ContactMessage): Promise<void> {
  const res = await fetch(FUNCTION_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ANON_KEY}`,
      apikey: ANON_KEY,
    },
    body: JSON.stringify({ ...msg, motivo: MOTIVO[msg.motivo] ?? msg.motivo }),
  });
  if (!res.ok) throw new Error(`Contact form failed: ${res.status}`);
}
