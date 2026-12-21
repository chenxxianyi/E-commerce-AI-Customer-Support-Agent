// Build the research report HTML inputs: processed markdown + annotations JSON.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reportDiagrams } from './diagrams-report.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const srcPath = resolve(root, 'docs/05-国内智能客服Agent竞品调研.md');
const reportMd = resolve(here, 'report.md');
const annoPath = resolve(here, 'report.annotations.json');
const manifestPath = resolve(here, 'manifest.json');
const outHtml = resolve(root, 'research/国内智能客服Agent竞品调研报告.html');
mkdirSync(here, { recursive: true });

let raw = readFileSync(srcPath, 'utf8').replace(/^\uFEFF/, '');
const lines = raw.split(/\r?\n/);
// drop the leading H1 and the bold subtitle line: the HTML hero already renders both.
const h1 = lines.findIndex((l) => /^#\s+/.test(l.trim()));
const subtitleIdx = h1 >= 0 ? lines.findIndex((l, i) => i > h1 && l.trim()) : -1;
if (h1 >= 0) lines.splice(h1, 1);
if (subtitleIdx >= 0) lines.splice(subtitleIdx - (h1 >= 0 ? 1 : 0), 1);
const processed = ['---', 'type: research report', 'status: v1.0', '---', '', ...lines].join('\n');
writeFileSync(reportMd, processed, 'utf8');
const plines = processed.split(/\r?\n/);

const upgrades = [];
function insertEmbed({ diagram, anchor, label, caption }) {
  const hits = [];
  plines.forEach((ln, i) => { if (ln.includes(anchor)) hits.push(i + 1); });
  if (!hits.length) throw new Error(`anchor not found: ${anchor}`);
  upgrades.push({ type: 'embed', line: hits[0], label, caption, svg: reportDiagrams[diagram]() });
  console.log(`embed ${label} -> line ${hits[0]} (hits=${hits.length}) anchor=${anchor}`);
}
insertEmbed({
  diagram: 'timeline',
  anchor: '### 2.1 四个阶段',
  label: 'FIG.01 · 行业时间线',
  caption: '把五家关键动作放在一条时间线上：2025 年 2 月网易云商全面接入 DeepSeek，4 月京小智 5.0 平台上线与客悦·ONE 发布，7 月京东开源 JoyAgent，9 月店小蜜 5.0 发布、京小智 5.0 在 JDD 宣布对中小商家免费，2026 年 8 月智齿继续补强 Agents 工具能力。可以看到竞争正从「接入大模型」快速转向「工具执行与角色化 Agent」；时间线只梳理公开动作，不代表全部能力，也不构成效果排名。',
});
insertEmbed({
  diagram: 'routeMap',
  anchor: '### 5.1 三条路线的竞争壁垒不同',
  label: 'FIG.02 · 三条路线竞争格局',
  caption: '同样叫 Agent，平台的「深」、SaaS 的「广」与云厂商的「宽」解决的是不同问题。对个人项目而言，不可能同时复制三条路线；更可行的是在一条细分闭环里，把知识治理、工具执行、异常兜底与评测都做出可验证的证据。',
});

const anno = {
  meta: {
    title: '国内智能客服 Agent 竞品调研报告',
    subtitle: '5 款典型产品拆解、横向对比与电商客服 Agent 实践启示',
    author: 'AI 产品经理转行实战手册 · 竞品研究',
    date: '2026.12.21',
    reading_time: '约 30 分钟',
    tags: ['竞品调研', '智能客服', 'Agent', '电商'],
    hero_image: 'assets/hero-sync.webp',
    theme: 'ikb',
    type: 'research report',
    status: 'v1.0',
  },
  upgrades,
};
writeFileSync(annoPath, JSON.stringify(anno, null, 2), 'utf8');
writeFileSync(manifestPath, JSON.stringify({ id: 'cs-agent-competitor-report', src: reportMd, anno: annoPath, out: outHtml }, null, 2), 'utf8');
console.log('DONE. processed md + annotations written.');
