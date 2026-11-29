/**
 * POST /api/wompi/checkout — prepares a one-off donation for the Wompi payment window.
 *
 * Body: { amount: number (whole Colombian pesos), lang: 'es' | 'en' }
 * Returns what the Wompi widget needs: public key, a new reference, the amount in cents
 * and the integrity signature, which must be made here because it uses a secret.
 *
 * If the Wompi keys aren't set, it answers 503 and the donation box falls back to the contact form.
 */
import type { APIRoute } from 'astro';
import { WOMPI_PUBLIC_KEY, WOMPI_INTEGRITY_SECRET } from 'astro:env/server';
import { integritySignature, json, newReference } from '../../../lib/wompi';
import { localizedPath, routes } from '../../../i18n/utils';

export const prerender = false;

const CURRENCY = 'COP';
// Sanity limits for the amount typed in by donors (in pesos), to catch typos.
const MIN_AMOUNT = 1_000;
const MAX_AMOUNT = 50_000_000;

export const POST: APIRoute = async ({ request, url }) => {
  if (!WOMPI_PUBLIC_KEY || !WOMPI_INTEGRITY_SECRET) {
    console.error('Wompi: WOMPI_PUBLIC_KEY or WOMPI_INTEGRITY_SECRET is not set');
    return json(503, { ok: false, error: 'not_configured' });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }

  const amount = Number(data.amount);
  if (!Number.isInteger(amount) || amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    return json(400, { ok: false, error: 'invalid_amount', min: MIN_AMOUNT, max: MAX_AMOUNT });
  }
  const lang = data.lang === 'en' ? 'en' : 'es';

  const reference = newReference();
  const amountInCents = amount * 100;
  // After paying, Wompi sends the donor here and adds ?id=<transaction id>.
  const redirectUrl = new URL(`${localizedPath(routes.donateThanks, lang)}/`, url.origin).href;

  return json(200, {
    ok: true,
    publicKey: WOMPI_PUBLIC_KEY,
    currency: CURRENCY,
    amountInCents,
    reference,
    signature: integritySignature(reference, amountInCents, CURRENCY, WOMPI_INTEGRITY_SECRET),
    redirectUrl,
  });
};
