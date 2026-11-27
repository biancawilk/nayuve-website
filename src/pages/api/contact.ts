/**
 * POST /api/contact — receives the contact form and emails it to the foundation through Resend.
 *
 * Runs on the server (a Vercel function); every other page of the site is static.
 * Settings come from Vercel → Settings → Environment Variables (see `env` in astro.config.mjs):
 *   RESEND_API_KEY  required — Resend API key
 *   CONTACT_TO      optional — recipient (default fundacion@nayuve.org)
 *   CONTACT_FROM    optional — sender, must be on a domain verified in Resend
 *                   (default "Formulario Nayuve <formulario@nayuve.org>")
 */
import type { APIRoute } from 'astro';
import { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } from 'astro:env/server';

export const prerender = false;

const REASONS: Record<string, string> = {
  volunteer: 'Quiero ser voluntario',
  donate: 'Quiero donar',
  other: 'Otro motivo',
};

const LIMITS = { nombre: 120, email: 200, telefono: 40, mensaje: 5000 };

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }

  const field = (name: string) => (typeof data[name] === 'string' ? (data[name] as string).trim() : '');
  const nombre = field('nombre');
  const email = field('email');
  const telefono = field('telefono');
  const motivo = field('motivo');
  const mensaje = field('mensaje');
  const lang = field('lang') === 'en' ? 'en' : 'es';

  // Hidden "website" field: people never see it, simple spam bots fill it in. Pretend it worked.
  if (field('website')) return json(200, { ok: true });

  if (!nombre || !email || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { ok: false, error: 'invalid_fields' });
  }
  if (
    nombre.length > LIMITS.nombre ||
    email.length > LIMITS.email ||
    telefono.length > LIMITS.telefono ||
    mensaje.length > LIMITS.mensaje
  ) {
    return json(400, { ok: false, error: 'too_long' });
  }

  if (!RESEND_API_KEY) {
    console.error('Contact form: RESEND_API_KEY is not set');
    return json(500, { ok: false, error: 'not_configured' });
  }

  const reason = REASONS[motivo] ?? REASONS.other;
  const rows: [string, string][] = [
    ['Nombre', nombre],
    ['Correo', email],
    ['Teléfono', telefono || '—'],
    ['Motivo', reason],
    ['Idioma del sitio', lang === 'en' ? 'Inglés' : 'Español'],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMensaje:\n${mensaje}\n\n— Enviado desde el formulario de nayuve.org`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#1E1A16;line-height:1.5">
      <h2 style="color:#0852AA;margin:0 0 16px">Nuevo mensaje desde nayuve.org</h2>
      <table style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:4px 16px 4px 0;color:#8A7F70;vertical-align:top">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin:20px 0 6px;color:#8A7F70">Mensaje</p>
      <div style="white-space:pre-wrap;background:#FFFCF6;border:1px solid #EFE7D8;border-radius:12px;padding:14px">${escapeHtml(mensaje)}</div>
      <p style="margin-top:20px;font-size:13px;color:#8A7F70">Puedes responder directamente a este correo para contestarle a ${escapeHtml(nombre)}.</p>
    </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: email,
      subject: `${reason}: mensaje de ${nombre}`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error('Contact form: Resend error', res.status, await res.text());
    return json(502, { ok: false, error: 'send_failed' });
  }
  return json(200, { ok: true });
};
