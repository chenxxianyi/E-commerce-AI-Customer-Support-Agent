// Post-process rendered HTML: remove remote font links (offline friendly) and
// add a small stylesheet so diagrams/summary cards break out to the 800px media column.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(here, 'manifest.json'), 'utf8'));

const STYLE_ID = 'handbook-visual-overrides';
const CSS = `
<style id="${STYLE_ID}">
/* —— 图文手册：让信息图与速查卡使用媒体宽栏，而不是缩在正文栏里 —— */
.section > .embed-card,
.section > .summary-card {
  grid-column: 1 / 4;
  justify-self: center;
  width: 100%;
  max-width: var(--media);
}
.section > .aside-card {
  grid-column: 1 / 4;
  justify-self: center;
  width: 100%;
  max-width: 660px;
}
.section > .table-wrap {
  max-width: 980px;
}
.embed-body {
  padding: 24px 20px 20px;
  align-items: center;
}
.embed-body > svg {
  display: block;
  width: 100%;
  height: auto;
  max-width: 100%;
}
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
@media (max-width: 640px) {
  .embed-body { overflow-x: auto; }
  .embed-body > svg { min-width: 540px; }
  .embed-caption { padding: 0 18px 18px; }
}
@media print {
  .embed-card, .summary-card, .aside-card { break-inside: avoid; }
  .section > .table-wrap { max-width: 100%; }
  .embed-body { padding: 14px 12px 10px; }
  .embed-caption { font-size: 9.6pt; line-height: 1.6; padding: 0 16px 14px; }
  .section > .embed-card, .section > .summary-card, .section > .aside-card { max-width: 100%; }
}
</style>
`;

for (const item of manifest) {
  let html = readFileSync(item.out, 'utf8');
  // strip remote font links so the page opens instantly offline and export never waits on them
  html = html.replace(/<link[^>]+href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"]*"[^>]*>\s*/g, '');
  html = html.replace(/<link[^>]+rel="preconnect"[^>]+href="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*>\s*/g, '');
  // The source docs cross-link each other as .md files. In the rendered handbook those links
  // should land on the corresponding illustrated HTML page instead of a missing file next to it.
  const MD_LINKS = {
    '01-AI产品经理转行学习路线.md': '01-roadmap.html',
    '02-电商客服Agent项目实战方案.md': '02-project.html',
    '03-评测与指标体系.md': '03-evaluation.html',
    '04-12周执行清单与模板.md': '04-execution.html',
    'README.md': 'index.html',
  };
  for (const [md, page] of Object.entries(MD_LINKS)) {
    html = html.split(`href="${md}"`).join(`href="${page}"`);
    html = html.split(`href="./${md}"`).join(`href="${page}"`);
    html = html.split(`href="docs/${md}"`).join(`href="${page}"`);
  }
  html = html.replace(new RegExp(`<style id="${STYLE_ID}">[\\s\\S]*?<\\/style>\\s*`, 'g'), '');
  if (!html.includes('</head>')) throw new Error(`no </head> in ${item.out}`);
  html = html.replace('</head>', `${CSS}</head>`);
  writeFileSync(item.out, html, 'utf8');
  const remote = /fonts\.(?:googleapis|gstatic)\.com/.test(html);
  console.log(`${item.id}: patched ${item.out} (${Math.round(html.length / 1024)} KB)${remote ? '  ! still references remote fonts' : ''}`);
}
console.log('DONE postprocess.');
