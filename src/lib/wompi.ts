/**
 * Shared helpers for the Wompi donation endpoints (src/pages/api/wompi/*).
 *
 * Settings come from Vercel → Settings → Environment Variables (see `env` in astro.config.mjs).
 * Use the TEST keys (pub_test_…, test_integrity_…, prv_test_…) for Preview and the
 * PRODUCTION keys (pub_prod_…, prod_integrity_…, prv_prod_…) for Production.
 * Docs: https://docs.wompi.co/docs/colombia/widget-checkout-web/
 */
import { createHash } from 'node:crypto';

/** Sandbox or production API, picked from the key itself so keys and API can't get mixed up. */
export const wompiApiBase = (key: string) =>
  key.includes('_test_') ? 'https://sandbox.wompi.co/v1' : 'https://production.wompi.co/v1';

/** Integrity signature: SHA-256 of reference + amount in cents + currency + integrity secret. */
export const integritySignature = (reference: string, amountInCents: number, currency: string, secret: string) =>
  createHash('sha256').update(`${reference}${amountInCents}${currency}${secret}`).digest('hex');

/** Unique payment reference, e.g. NAY-MI4K2X9Q-3F8A1C2B. Wompi needs a new one for every payment. */
export const newReference = () =>
  `NAY-${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`.toUpperCase();

export const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
