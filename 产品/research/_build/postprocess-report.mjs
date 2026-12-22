// Post-process the rendered report HTML: offline fonts + readable wide tables/diagrams.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(here, 'manifest.json'), 'utf8'));
let html = readFileSync(manifest.out, 'utf8');

// remove remote font links (fallback to system fonts, offline friendly)
html = html.replace(/<link[^>]+href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"]*"[^>]*>\s*/g, '');
html = html.replace(/<link[^>]+rel="preconnect"[^>]+href="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*>\s*/g, '');

const STYLE_ID = 'research-report-overrides';
const CSS = `
<style id="${STYLE_ID}">
/* diagram cards break out of the prose column */
.section > .embed-card {
  grid-column: 1 / 4;
  justify-self: center;
  width: 100%;
  max-width: var(--media);
}
/* wide comparison tables get more room than the default 800px media column */
.section > .table-wrap {
  max-width: 1000px;
}
.embed-body { padding: 24px 20px 20px; align-items: center; }
.embed-body > svg { display: block; width: 100%; height: auto; max-width: 100%; }
.embed-label { letter-spacing: 0.14em; }
.embed-caption {
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.75;
  letter-spacing: 0;
  text-transform: none;
  text-align: start;
  color: var(--fg-secondary, var(--muted));
  padding: 0 26px 22px;
  margin: 0;
}
/* make the report's blockquotes read as analyst callouts: they already use the theme's quote card;
   keep prose width for readability, but allow slightly wider tables on screen */
.table-wrap td, .table-wrap th { vertical-align: top; }
@media (max-width: 640px) {
  .embed-body { overflow-x: auto; }
  .embed-body > svg { min-width: 540px; }
  .embed-caption { padding: 0 18px 18px; }
  .section > .table-wrap { max-width: 100%; }
}
</style>
`;
html = html.replace(new RegExp(`<style id="${STYLE_ID}">[\\s\\S]*?<\\/style>\\s*`, 'g'), '');
html = html.replace('</head>', `${CSS}</head>`);
writeFileSync(manifest.out, html, 'utf8');
console.log(`patched ${manifest.out} (${Math.round(html.length / 1024)} KB)`);
