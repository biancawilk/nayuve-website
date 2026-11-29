// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://nayuve.org',

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // Generates /sitemap-index.xml; each page lists its Spanish/English twin for Google.
    sitemap({
      // The donation thank-you pages are only for people coming back from Wompi.
      filter: (page) => !page.includes('/dona/gracias'),
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-CO', en: 'en' },
      },
    }),
  ],

  // All pages stay static; only /api/contact and /api/wompi/* run on the server (as a Vercel function).
  adapter: vercel(),

  // Contact form and Wompi settings, read at runtime on Vercel (Settings → Environment Variables).
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO: envField.string({ context: 'server', access: 'secret', default: 'fundacion@nayuve.org' }),
      CONTACT_FROM: envField.string({
        context: 'server',
        access: 'secret',
        default: 'Formulario Nayuve <formulario@nayuve.org>',
      }),
      // Wompi donations (one-off). Test keys for Preview, production keys for Production.
      WOMPI_PUBLIC_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      WOMPI_INTEGRITY_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      WOMPI_PRIVATE_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});