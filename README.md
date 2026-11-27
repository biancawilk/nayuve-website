# nayuve.org

The public website for Fundación Nayuve, built with [Astro](https://astro.build) + Tailwind CSS v4, styled from the org's brand system.

## Structure

```
design/nayuve-brand-basics-v2.dc.html   → canonical brand reference (colors, type, components)
src/styles/global.css                   → brand tokens as Tailwind @theme values
src/i18n/{es,en}.ts                      → all page copy, Spanish (default) and English
src/components/                         → Logo, Navbar, Footer, Button, Badge, Card, FormField, SectionHeading
src/layouts/Layout.astro                → shared page shell (head, nav, footer)
src/pages/*.astro                       → Spanish pages (unprefixed: /, /voluntariado, /dona, /transparencia, /contacto)
src/pages/en/*.astro                    → English mirrors (/en, /en/voluntariado, ...)
public/images/, public/documents/       → real photos and transparency PDFs go here (see the README in each)
```

## Commands

| Command           | Action                                      |
| :----------------- | :------------------------------------------ |
| `npm install`       | Install dependencies                        |
| `npm run dev`        | Start the dev server at `localhost:4321`    |
| `npm run build`      | Build the static site to `./dist/`          |
| `npm run preview`    | Preview the production build locally        |

## Before going live

1. **Photos** — drop real photography into `public/images/` and swap the placeholder blocks in `src/pages/*.astro` for real images.
2. **Transparency PDFs** — add `politica-proteccion-datos.pdf` and `estatutos.pdf` to `public/documents/`.
3. **Contact form** — `src/pages/contacto.astro` and `src/pages/en/contacto.astro` post to a placeholder Formspree URL (`FORM_ACTION`). Create a free [Formspree](https://formspree.io) form (or swap in a different backend) and update that constant in both files.
4. **Deploy** — import this repo into [Vercel](https://vercel.com/new); the Astro framework preset is auto-detected, no config needed. Point the `nayuve.org` domain at the new deployment once you're happy with it.

## Updating the brand system

`design/nayuve-brand-basics-v2.dc.html` is the source of truth for the visual language. If it changes, update the matching tokens in `src/styles/global.css`'s `@theme` block (colors, fonts, radii) rather than hardcoding new values in individual pages.
