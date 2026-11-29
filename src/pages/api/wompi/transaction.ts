/**
 * GET /api/wompi/transaction?id=<transaction id> — tells the thank-you page how a payment went.
 *
 * Wompi only answers these lookups with the private key, so it happens here on the server.
 * Only the status, amount and reference go back to the browser, never the donor's details.
 */
import type { APIRoute } from 'astro';
import { WOMPI_PRIVATE_KEY } from 'astro:env/server';
import { json, wompiApiBase } from '../../../lib/wompi';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get('id') ?? '';
  if (!/^[A-Za-z0-9-]{1,64}$/.test(id)) return json(400, { ok: false, error: 'invalid_id' });

  if (!WOMPI_PRIVATE_KEY) {
    console.error('Wompi: WOMPI_PRIVATE_KEY is not set');
    return json(503, { ok: false, error: 'not_configured' });
  }

  const res = await fetch(`${wompiApiBase(WOMPI_PRIVATE_KEY)}/transactions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${WOMPI_PRIVATE_KEY}` },
  });
  if (!res.ok) {
    console.error('Wompi: transaction lookup failed', res.status, await res.text());
    return json(res.status === 404 ? 404 : 502, { ok: false, error: 'lookup_failed' });
  }

  const { data } = (await res.json()) as {
    data: { status: string; amount_in_cents: number; currency: string; reference: string };
  };
  return json(200, {
    ok: true,
    status: data.status, // PENDING, APPROVED, DECLINED, VOIDED or ERROR
    amount: Math.round(data.amount_in_cents / 100),
    currency: data.currency,
    reference: data.reference,
  });
};
