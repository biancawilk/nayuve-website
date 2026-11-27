# nayuve.org — Fundación Nayuve website

Public website of Fundación Nayuve (Pereira, Colombia): a foundation that gives children from low-income neighbourhoods a safe place to play, learn and believe in themselves. Live at https://nayuve.org, Spanish first, with an English mirror under `/en`.

**Who you're working with:** the site owner is not a developer. Explain in plain language, give click-by-click steps for outside services (Vercel, Hostinger, Resend, Google), and check visual changes in a browser (screenshots) before reporting them done.

## Working preferences

- **Propose before bigger changes.** For design or content batches, describe what you'll do (with options and a recommendation), wait for a choice, then build. Small explicit edits can be done directly.
- **Never invent facts.** Amounts, numbers of children, dates, claims of impact: ask. Donation amounts only "help pay for part of" what they fund.
- **Commit and push only when asked.** Pushing to `main` publishes to nayuve.org within about a minute.
- Spanish copy uses inclusive language ("niñas y niños"), warm and plain, second person.

## Foundation context

Mission, methodology, ethics, programs, key messages, donation tiers and brand summary live in the foundation's context repo: https://github.com/biancawilk/nayuve (Spanish). Read it before writing or changing copy.

## How the site is built

- [Astro](https://astro.build) + Tailwind CSS v4. All pages are static; only `/api/contact` runs on the server (via `@astrojs/vercel`).
- `src/i18n/es.ts` / `en.ts`: **all page text**, photos per section and donation tiers. Change copy here, in both languages.
- `src/components/pages/*Page.astro`: one component per subpage, shared by Spanish and English. `src/pages/` and `src/pages/en/` only wrap them.
- `src/components/HomeHero.astro` + `HomeSections.astro`: the homepage. `DonationBox.astro`: donation tiles (used on `/` and `/dona`).
- `PageHero.astro` (blue hero with photo and wavy edge), `CtaBand.astro` (closing blue box), `Motif.astro` (logo patterns), `SectionHeading.astro`.
- `src/layouts/Layout.astro`: head, sharing tags, menu, footer. Pages with a blue hero pass `flatMenu` (menu without a bar until you scroll).
- `src/styles/global.css`: brand tokens (`@theme`) and the floating animation.
- Page addresses match the old site: `/`, `/dona`, `/voluntariado`, `/transparencia`, `/contacto` (+ `/en/...`). Keep them stable.
- Generated automatically: `sitemap-index.xml`, `404.html`. Also `public/robots.txt`, `public/og-image.jpg` (sharing image).

## Brand rules (as built)

- Colours: Royal Blue `#0852AA` (heroes, menu, primary buttons), Marigold `#F2A81E` (warm buttons like Donar, key words on blue), Desert Sun `#D08303` (the logo's Y and small details on cream), Cream `#FFFCF6` page background, soft tints for bands and cards.
- Type: Baloo 2 for titles, Nunito Sans for text.
- **Patterns from the logo** (`Motif.astro`): spiral, rays, dashes, drips, zigzag, spiral band. Two or three per section at most, big ones faint, never over faces or text.
- **Readable small text (4.5:1):** never put small text in Desert Sun or Marigold. Section labels on cream are `text-sun-text` with `text-sun` dashes; on blue they're Cream with Marigold dashes.
- The full brand guide (logo, colours, patterns, interface) is the "Nayuve Brand Basics v2" design on claude.ai: https://claude.ai/artifact/9jABeBj2fbMKMt7oFTukib. The copy in `design/` is an older export.
- Photos of children: use only photos with parents' consent.

## Hosting, domain and email — handle with care

| What | Where |
|---|---|
| Code | GitHub `biancawilk/nayuve-website`, branch `main` |
| Hosting | Vercel (team "nayuve", project "nayuve-website"); every push to `main` deploys automatically, other branches get preview links |
| Domain & DNS | Hostinger. `A @` and `CNAME www` point to Vercel |
| Email | Google Workspace (fundacion@nayuve.org) |
| Contact form | `src/pages/api/contact.ts` → Resend (domain nayuve.org verified) → fundacion@nayuve.org, reply-to = visitor |

- ⚠️ **Never change or remove** the DNS records `MX smtp.google.com`, the `google-site-verification` TXT, the SPF TXT `v=spf1 include:_spf.google.com ~all`, `_dmarc`, `google._domainkey`, or Resend's `resend._domainkey` and `send` records. They keep email and the contact form working.
- Contact form settings are Vercel environment variables: `RESEND_API_KEY` (secret, Production + Preview), optional `CONTACT_TO` and `CONTACT_FROM`. **A changed variable only applies after a redeploy.** Never put the key in code or chat.
- The old site was a Lovable app; nothing depends on Lovable any more.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status` and `astro dev logs`. Build with `npm run build` (must pass before pushing).

## Astro documentation

Full documentation: https://docs.astro.build. Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
