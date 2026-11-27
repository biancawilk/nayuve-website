# nayuve.org

The public website of Fundación Nayuve, built with [Astro](https://astro.build) + Tailwind CSS v4. Live at https://nayuve.org (Spanish) and https://nayuve.org/en (English).

For how the site is hosted, the brand rules and how to work on it, see [CLAUDE.md](CLAUDE.md). For the foundation itself (mission, programs, key messages), see [biancawilk/nayuve](https://github.com/biancawilk/nayuve).

## Structure

```
src/i18n/{es,en}.ts              → all page text, Spanish (default) and English
src/pages/*.astro, src/pages/en/ → thin routes: /, /dona, /voluntariado, /transparencia, /contacto (+ /en/…), 404
src/pages/api/contact.ts         → contact form endpoint (Vercel function → Resend → fundacion@nayuve.org)
src/components/pages/            → one component per subpage, shared by both languages
src/components/                  → HomeHero, HomeSections, DonationBox, PageHero, CtaBand, Motif (logo patterns),
                                   Navbar, Footer, Card, Button, SectionHeading, …
src/layouts/Layout.astro         → page shell: head + sharing tags, menu, footer
src/styles/global.css            → brand tokens (Tailwind @theme)
public/images/                   → photos (children's photos only with parents' consent)
public/documents/                → transparency PDFs
design/                          → older export of the brand guide; the current one is on claude.ai (see CLAUDE.md)
```

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the site (must pass before pushing)   |
| `npm run preview` | Preview the production build locally        |

## Publishing

Every push to `main` is deployed to nayuve.org by Vercel within about a minute; other branches get a preview link. The contact form needs the `RESEND_API_KEY` environment variable in Vercel (Production + Preview).
