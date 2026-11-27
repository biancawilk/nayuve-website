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
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-CO', en: 'en' },
      },
    }),
  ],

  // All pages stay static; only /api/contact runs on the server (as a Vercel function).
  adapter: vercel(),

  // Contact form settings, read at runtime on Vercel (Settings → Environment Variables).
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO: envField.string({ context: 'server', access: 'secret', default: 'fundacion@nayuve.org' }),
      CONTACT_FROM: envField.string({
        context: 'server',
        access: 'secret',
        default: 'Formulario Nayuve <formulario@nayuve.org>',
      }),
    },
  },
});