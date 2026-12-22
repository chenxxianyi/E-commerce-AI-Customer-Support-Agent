// Build the illustrated requirements HTML inputs from 产品/06 (single source of truth).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { requirementDiagrams } from './diagrams.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const srcPath = resolve(root, '06-虚拟电商客服Agent需求规格说明书.md');
const genDir = resolve(here, 'generated');
mkdirSync(genDir, { recursive: true });
const reportMd = resolve(genDir, 'report.md');
const annoPath = resolve(genDir, 'annotations.json');
const manifestPath = resolve(genDir, 'manifest.json');
const outHtml = resolve(root, 'requirements/index.html');

let raw = readFileSync(srcPath, 'utf8').replace(/^\uFEFF/, '');
const lines = raw.split(/\r?\n/);
const h1 = lines.findIndex((l) => /^#\s+/.test(l.trim()));
if (h1 >= 0) lines.splice(h1, 1);
const processed = ['---', 'type: product requirement', 'status: v1.0', '---', '', ...lines].join('\n');
writeFileSync(reportMd, processed, 'utf8');
const plines = processed.split(/\r?\n/);

const upgrades = [];
function insertEmbed({ diagram, anchor, label, caption }) {
  const hits = [];
  plines.forEach((ln, i) => { if (ln.includes(anchor)) hits.push(i + 1); });
  if (hits.length !== 1) throw new Error(`anchor ${JSON.stringify(anchor)} expected 1 hit, got ${hits.length}`);
  upgrades.push({ type: 'embed', line: hits[0], label, caption, svg: requirementDiagrams[diagram]() });
  console.log(`${label} -> line ${hits[0]}  anchor=${anchor}`);
}

insertEmbed({
  diagram: 'requirementGlance', anchor: '## 1. 项目背景与目标',
  label: 'FIG.01 · 需求全景',
  caption: '把这页当作整份需求的目录：先记住服务谁、首期只做三类任务、明确不做写操作和投诉赔付等高风险场景；下面每一章都是这张图的展开。',
});
insertEmbed({
  diagram: 'journeyMap', anchor: '### 5.1 主流程（正常路径）',
  label: 'FIG.02 · 三条任务旅程',
  caption: '三条旅程都遵循同一个逻辑：先判断风险与范围，再检索或调用只读工具，最后给出有依据的结果或走兜底。注意物流核验、工具失败、资格三态与「不代提交」这些边界，它们比功能数量更能决定上线安全。',
});
insertEmbed({
  diagram: 'frMap', anchor: '### 6.1 会话与体验',
  label: 'FIG.03 · 功能需求地图',
  caption: '26 条需求分布在 6 个能力域，其中 24 条 P0 是 MVP 的必过项；FR-25、FR-26 是后续运营增强。编号同时贯穿本文档、原型代码与评测用例，避免「文档一套、实现一套」。',
});
insertEmbed({
  diagram: 'toolBoundary', anchor: '**首期禁止注册的工具**',
  label: 'FIG.05 · 工具与权限边界',
  caption: '这张图回答「Agent 能做什么、不能做什么」：先核验订单归属，再允许读取；只读工具负责查证，唯一的写操作是创建人工工单；退款、改地址、改价等写操作首期不注册、不调用、不声称已办理。',
});
insertEmbed({
  diagram: 'knowledgeGovernance', anchor: '### 7.1 知识源与责任',
  label: 'FIG.04 · 知识治理与规则优先级',
  caption: '政策类错误通常不是模型不会答，而是答了过期、冲突或越权的版本。用 SKU > 品类 > 店铺 > 平台的优先级裁决，同级取最新生效；每条知识必须有负责人、版本与生效日期，仍不确定就转人工。',
});
insertEmbed({
  diagram: 'acceptanceBoard', anchor: '### 10.1 核心指标口径',
  label: 'FIG.06 · 验收标准',
  caption: '验收由「评测集 + 门槛」共同组成：120 条分层用例保证覆盖面，门槛同时看任务、依据、工具、安全、转人工、时延和成本；虚拟数字用于练手，真实项目必须先用商家基线重新校准。',
});
insertEmbed({
  diagram: 'deliveryRoadmap', anchor: '| 版本 | 目标 | 关键交付物 | 进入下一阶段的门槛 |',
  label: 'FIG.07 · 交付路线',
  caption: '五周对应五个版本，每一版只验证一个核心假设并留下可验收证据：先有可运行基线与日志，再让回答有依据，然后让工具和人工闭环安全可用，最后才是体验、运营与可讲述的作品集。',
});

const anno = {
  meta: {
    title: '「栖木家居」电商智能客服 Agent 虚拟需求规格说明书',
    subtitle: '一页看懂范围、规则、功能、接口与验收标准：给个人练手项目的可执行需求基准',
    author: 'AI 产品经理转行实战手册 · 虚拟项目组',
    date: '2026.12.22',
    reading_time: '约 25 分钟',
    tags: ['虚拟需求', '电商客服', 'Agent', 'PRD'],
    hero_image: 'assets/hero-paper.webp',
    theme: 'ikb',
    type: 'product requirement',
    status: 'v1.0',
  },
  upgrades,
};
writeFileSync(annoPath, JSON.stringify(anno, null, 2), 'utf8');
writeFileSync(manifestPath, JSON.stringify({ id: 'requirements', src: reportMd, anno: annoPath, out: outHtml }, null, 2), 'utf8');
console.log('DONE. processed markdown + annotations written.');
