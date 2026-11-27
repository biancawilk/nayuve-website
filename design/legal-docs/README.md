# Legal document templates

`politica-proteccion-datos.html` and `estatutos.html` are the source for the
branded PDFs at `public/documents/`. They're plain HTML/CSS styled from the
brand system (`design/nayuve-brand-basics-v2.dc.html`) — same legal text as
the originals, just restyled with Nayuve's colors, type, and layout.

## Regenerating the PDFs

If the legal text changes, edit the HTML here, then render with headless
Chrome + Puppeteer (or any Chromium build):

```js
const puppeteer = require('puppeteer-core');
const browser = await puppeteer.launch({ executablePath: '/path/to/chrome', headless: 'new' });
const page = await browser.newPage();
await page.goto('file:///path/to/estatutos.html', { waitUntil: 'networkidle0' });
await page.pdf({
  path: 'estatutos.pdf',
  format: 'Letter',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: `<div style="width:100%;font-family:'Nunito Sans',sans-serif;font-size:8px;color:#8A7F70;display:flex;justify-content:space-between;padding:0 56px;">
    <span>Fundación Nayuve</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  margin: { top: '0.3in', bottom: '0.6in', left: '0', right: '0' },
});
```

Drop the result into `public/documents/` with the same filename the site
already links to (`politica-proteccion-datos.pdf`, `estatutos.pdf`).
