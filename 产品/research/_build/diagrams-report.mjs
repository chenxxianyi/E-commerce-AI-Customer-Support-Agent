import { svg, header, bullets, text, rect, circle, line } from '../../visual/_build/lib.mjs';

/* ============================================================
   R1 · 2025—2026 关键动作时间线
   ============================================================ */
export function timeline() {
  const id = 'r01';
  const h = header('FIG.01 / 行业时间线', '2025—2026：智能客服 Agent 化的关键动作');
  const out = [h.svg];
  const events = [
    { date: '2025.02', title: '网易云商全面接入 DeepSeek', sub: '七鱼：坐席助手 · 工单助手 · 知识库助手 · 客户之声助手', hot: false },
    { date: '2025.04', title: '京小智 5.0 平台上线；客悦·ONE 发布', sub: '京东：言犀 + DeepSeek，4 大数字员工；百度：服务营销一体化数字员工', hot: false },
    { date: '2025.07', title: '京东大模型品牌升级 JoyAI，开源 JoyAgent', sub: '企业级多智能体：前端、后端、框架、引擎与核心子智能体开源', hot: false },
    { date: '2025.09.04', title: '店小蜜 5.0 发布', sub: '从应答到主动服务；售后由文本回复升级为工具回复，联通商家工单系统', hot: true },
    { date: '2025.09.25', title: '京小智 5.0 在 JDD 发布，9·28 起对中小商家免费', sub: '客服、导购、质检、分析等角色 Agent 协作；平台以免费换生态覆盖', hot: false },
    { date: '2026.08.25', title: '智齿科技：Agents 工具能力与 Nexus 语音渠道升级', sub: '从「会回答」继续走向「能调用工具做事」，坐席工作台同步优化', hot: false },
  ];
  const xLine = 170;
  const firstY = 126, gap = 72;
  out.push(line(xLine, 106, xLine, firstY + gap * (events.length - 1) + 10, { stroke: 'var(--line)', sw: 1.6 }));
  events.forEach((e, i) => {
    const cy = firstY + i * gap;
    const cyDate = cy;
    // date pill
    out.push(rect(28, cyDate - 15, 124, 30, { fill: 'var(--ink)' }));
    out.push(text(90, cyDate + 4.5, e.date, { size: 11.2, weight: 700, mono: true, fill: 'var(--paper)', anchor: 'middle' }));
    // node
    out.push(circle(xLine, cyDate, 8, { fill: e.hot ? 'var(--accent)' : 'var(--paper)', stroke: e.hot ? 'var(--accent)' : 'var(--ink)', sw: 2.2 }));
    if (e.hot) out.push(circle(xLine, cyDate, 3, { fill: 'var(--accent-on)' }));
    // card
    out.push(rect(196, cyDate - 27, 496, 56, { fill: 'var(--paper)' }));
    if (e.hot) out.push(rect(196, cyDate - 27, 4, 56, { fill: 'var(--accent)' }));
    out.push(text(212, cyDate - 3, e.title, { size: 13.8, weight: 700 }));
    out.push(text(212, cyDate + 16, e.sub, { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  });
  out.push(rect(28, 520, 664, 44, { fill: 'var(--accent-soft)' }));
  out.push(text(360, 547.5, '共同方向：回答 → 执行 → 协作；竞争焦点从「模型」转向知识、工具与运营。', { size: 13.3, weight: 700, anchor: 'middle' }));
  return svg(id, 584, out, '2025到2026年国内智能客服Agent关键动作时间线：网易云商接入DeepSeek、京小智5.0与客悦ONE发布、JoyAI与JoyAgent开源、店小蜜5.0发布、京小智面向中小商家免费开放、智齿升级Agents工具能力。');
}

/* ============================================================
   R2 · 三条路线竞争格局
   ============================================================ */
export function routeMap() {
  const id = 'r02';
  const h = header('FIG.02 / 竞争格局', '三条路线，各自把不同环节做深');
  const out = [h.svg];
  const cols = [
    {
      en: 'PLATFORM', title: '平台自研型', products: '店小蜜 5.0 · 京小智 5.0', statement: '用交易闭环做深执行',
      headerFill: 'var(--ink)', headerColor: 'var(--paper)', labelColor: 'var(--accent-soft)',
      moat: ['订单 / 物流 / 售后 / 工单系统', '平台商家规模与交易数据'],
      capability: ['售后工具回复与工单流转', '按岗位拆分的 Agent 矩阵'],
      risk: ['强绑定自家生态', '效果口径与独立验证有限'],
    },
    {
      en: 'SAAS', title: '全渠道客服 SaaS 型', products: '网易七鱼 · 智齿科技', statement: '用连接与治理做广',
      headerFill: 'var(--accent)', headerColor: 'var(--accent-on)', labelColor: 'var(--accent-on)',
      moat: ['全渠道接入与统一联络底座', '知识分层、治理与人机协作'],
      capability: ['坐席 / 工单 / 知识库助手', '文本 + 语音双模态、海外渠道'],
      risk: ['自主执行深度待验证', '知识运营与集成成本高'],
    },
    {
      en: 'CLOUD', title: '云厂商一体型', products: '百度智能云 · 客悦·ONE', statement: '用模型与全链路做宽',
      headerFill: 'var(--ink)', headerColor: 'var(--paper)', labelColor: 'var(--accent-soft)',
      moat: ['文心 / DeepSeek 等模型与云', '客服 + 外呼 + 洞察组合'],
      capability: ['数字员工服务营销闭环', '实时知识库与客户洞察'],
      risk: ['行业适配与实施周期', '公开可验证效果较少'],
    },
  ];
  const w = 212, gap = 14, yHead = 104, bodyY = 160, bodyH = 304;
  cols.forEach((c, i) => {
    const x = 28 + i * (w + gap);
    // header
    out.push(rect(x, yHead, w, 56, { fill: c.headerFill }));
    out.push(text(x + 12, yHead + 18, c.en, { size: 8.8, weight: 700, mono: true, fill: c.labelColor, spacing: 1.0, opacity: 0.8 }));
    out.push(text(x + 12, yHead + 39, c.title, { size: 15.8, weight: 700, fill: c.headerColor }));
    out.push(text(x + 12, yHead + 52, c.products, { size: 9.8, weight: 500, fill: c.headerColor, opacity: 0.75 }));
    // body
    out.push(rect(x, bodyY, w, bodyH, { fill: 'var(--paper)' }));
    out.push(text(x + 12, bodyY + 29, c.statement, { size: 18.5, weight: 700 }));
    out.push(rect(x + 12, bodyY + 40, 34, 3, { fill: 'var(--accent)' }));
    const blocks = [
      { label: '核心壁垒', items: c.moat },
      { label: '标志能力', items: c.capability },
      { label: '主要风险', items: c.risk },
    ];
    let by = bodyY + 62;
    blocks.forEach((b) => {
      out.push(text(x + 12, by, b.label, { size: 9.4, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
      const bb = bullets(x + 12, by + 19, b.items, { maxWidth: 184, size: 11.3, lineHeight: 15.8, gap: 2, indent: 9 });
      out.push(bb.svg);
      by = bb.nextY + 14;
    });
  });
  out.push(rect(28, 486, 664, 44, { fill: 'var(--ink)' }));
  out.push(text(360, 513, '共同分水岭：知识可信 × 工具可执行 × 异常可兜底 × 效果可评测', { size: 13.5, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  return svg(id, 552, out, '三条路线的竞争格局：平台自研型用交易闭环做深执行，全渠道客服SaaS型用连接与治理做广，云厂商一体型用模型与全链路做宽。');
}

export const reportDiagrams = { timeline, routeMap };
