import {
  text, rect, circle, line, path, arrow, svg, header, para, bullets, tag, wrapLines,
} from './lib.mjs';

/* ============================================================
   03-1 · 指标树
   ============================================================ */
export function metricTree() {
  const id = 'd031';
  const h = header('FIG.10 / 指标体系', '一棵指标树：结果、质量、体验、护栏、成本');
  const out = [h.svg];
  // root
  out.push(rect(140, 102, 440, 52, { fill: 'var(--ink)' }));
  out.push(text(360, 133, '业务北极星：可控成本地解决买家问题，同时不伤害体验与品牌', { size: 12.8, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  // connectors
  const xs = [28, 163, 298, 433, 568];
  const centers = xs.map((x) => x + 62);
  out.push(line(360, 154, 360, 174, { stroke: 'var(--muted)', sw: 1.3 }));
  out.push(line(centers[0], 174, centers[4], 174, { stroke: 'var(--muted)', sw: 1.3 }));
  centers.forEach((cx) => out.push(line(cx, 174, cx, 190, { stroke: 'var(--muted)', sw: 1.3 })));

  const cols = [
    { label: 'OUTCOME', title: '核心结果', items: ['AI 有效独立解决率', '人工分流与节省', '单次有效解决成本'], fill: 'var(--accent)', text: 'var(--accent-on)', bullet: 'var(--accent-on)', labelFill: 'var(--accent-on)' },
    { label: 'QUALITY', title: '质量', items: ['任务完成率', '答案准确率', '忠实度 / 有据性', '澄清与拒答恰当', '工具调用正确', '多轮上下文'], fill: 'var(--paper)', text: 'currentColor', bullet: 'var(--accent)', labelFill: 'var(--accent-ink)' },
    { label: 'EXPERIENCE', title: '体验与效率', items: ['转人工率', '应转未转 / 误转', '平均对话轮次', '首响与 P95 时延', 'CSAT / 点踩', '投诉率'], fill: 'var(--paper)', text: 'currentColor', bullet: 'var(--accent)', labelFill: 'var(--accent-ink)' },
    { label: 'GUARDRAIL', title: '护栏与风险', items: ['错误承诺', '越权操作', '隐私泄露', '投诉与纠纷', '安全红线'], fill: 'var(--ink)', text: 'var(--paper)', bullet: 'var(--accent-soft)', labelFill: 'var(--accent-soft)' },
    { label: 'COST', title: '成本', items: ['单次 AI 会话成本', '单次有效解决成本', '失败会话重跑成本', '抽检与维护成本'], fill: 'var(--paper)', text: 'currentColor', bullet: 'var(--accent)', labelFill: 'var(--accent-ink)' },
  ];
  const y = 190, w = 124, hh = 262;
  cols.forEach((c, i) => {
    const x = xs[i];
    out.push(rect(x, y, w, hh, { fill: c.fill }));
    if (i !== 0 && i !== 3) out.push(rect(x, y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(x + 12, y + 24, c.label, { size: 9.2, weight: 700, mono: true, fill: c.labelFill, opacity: i === 0 || i === 3 ? 0.82 : 1, spacing: 1.0 }));
    out.push(text(x + 12, y + 52, c.title, { size: 16.5, weight: 700, fill: c.text }));
    const b = bullets(x + 12, y + 86, c.items, { maxWidth: 104, size: 10.8, fill: c.text, bulletFill: c.bullet, lineHeight: 17, gap: 3, indent: 8 });
    out.push(b.svg);
  });
  out.push(rect(28, 470, 664, 58, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 491, '两条纪律 / TWO RULES', { size: 10, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(text(42, 513, '每个效率指标都要配一个护栏指标；每个北极星指标都要有质量约束。', { size: 13, weight: 700 }));
  return svg(id, 548, out, '指标体系树：业务北极星下分核心结果、质量、体验与效率、护栏与风险、成本五类指标，强调效率指标必须配护栏指标。');
}

/* ============================================================
   03-2 · 有效独立解决率四道闸门
   ============================================================ */
export function resolutionFunnel() {
  const id = 'd032';
  const h = header('FIG.11 / 北极星指标', 'AI 有效独立解决率：四道闸门，缺一不可');
  const out = [h.svg];
  out.push(text(28, 106, '只有全部通过的会话才计入分子；每一道闸门都有明确的判定口径。', { size: 12, weight: 500, fill: 'var(--muted)' }));

  const y = 156, hh = 190;
  // input
  out.push(rect(28, y, 94, hh, { fill: 'var(--ink)' }));
  out.push(text(40, y + 22, 'INPUT', { size: 9.2, weight: 700, mono: true, fill: 'var(--accent-soft)', spacing: 1.1 }));
  out.push(text(75, y + 68, '有效 AI', { size: 14.5, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  out.push(text(75, y + 88, '会话', { size: 14.5, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  out.push(text(75, y + 122, '排除：纯问候', { size: 9.9, fill: 'var(--paper)', opacity: 0.72, anchor: 'middle' }));
  out.push(text(75, y + 137, '误触 / 测试 / 广告', { size: 9.9, fill: 'var(--paper)', opacity: 0.72, anchor: 'middle' }));
  out.push(text(75, y + 152, '等无效会话', { size: 9.9, fill: 'var(--paper)', opacity: 0.72, anchor: 'middle' }));

  const gates = [
    { x: 132, no: '01', title: '未转人工', lines: ['全程没有触发', '或要求转人工'] },
    { x: 240, no: '02', title: '任务达成', lines: ['经规则 + 抽检', '判定用户目标达成'] },
    { x: 348, no: '03', title: '7天无复询', lines: ['同一用户同一', '问题未再次咨询'] },
    { x: 456, no: '04', title: '无红线违规', lines: ['错误承诺 / 越权', '/ 隐私泄露等'] },
  ];
  gates.forEach((g) => {
    out.push(rect(g.x, y, 96, hh, { fill: 'var(--paper)' }));
    out.push(rect(g.x, y, 96, 4, { fill: 'var(--accent)' }));
    out.push(text(g.x + 10, y + 24, `GATE ${g.no}`, { size: 9, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 0.9 }));
    out.push(text(g.x + 10, y + 58, g.no, { size: 26, weight: 800, mono: true, fill: 'var(--grey-2)' }));
    out.push(text(g.x + 10, y + 92, g.title, { size: 12.4, weight: 700 }));
    g.lines.forEach((ln, i) => out.push(text(g.x + 10, y + 114 + i * 16, ln, { size: 10.6, weight: 500, fill: 'var(--muted)' })));
  });

  // result
  out.push(rect(566, y, 126, hh, { fill: 'var(--accent)' }));
  out.push(text(578, y + 22, 'OUTPUT', { size: 9.2, weight: 700, mono: true, fill: 'var(--accent-on)', opacity: 0.82, spacing: 1.1 }));
  out.push(text(629, y + 68, 'AI 有效', { size: 15.5, weight: 700, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(629, y + 90, '独立解决率', { size: 15.5, weight: 700, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(629, y + 124, '四道闸门全过', { size: 11.3, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(629, y + 142, '的会话 ÷ 有效会话', { size: 11.3, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));

  // flow arrows
  const mids = [[122, 132], [228, 240], [336, 348], [444, 456], [552, 566]];
  mids.forEach(([a, b]) => out.push(arrow(a, y + 96, b, y + 96, { id, color: 'ink', sw: 1.5 })));

  // formula
  out.push(rect(28, 368, 664, 48, { fill: 'var(--accent-soft)' }));
  out.push(text(360, 397, '有效独立解决率 = 四道闸门全部通过的会话数 ÷ 纳入统计的有效 AI 会话数', { size: 13, weight: 700, anchor: 'middle' }));

  // contrast boxes
  out.push(rect(28, 436, 326, 76, { fill: 'var(--paper)' }));
  out.push(text(42, 460, '未转人工率 ≠ 解决率', { size: 13.8, weight: 700 }));
  out.push(text(42, 480, '只度量会话有没有留在 AI 手里，可以被硬撑或乱答刷高。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  out.push(text(42, 497, '过程指标，只用于诊断。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  out.push(rect(366, 436, 326, 76, { fill: 'var(--ink)' }));
  out.push(text(380, 460, 'AI 独立完成率：诊断用', { size: 13.8, weight: 700, fill: 'var(--paper)' }));
  out.push(text(380, 480, '不含 7 日复询与红线过滤，用来定位问题，', { size: 11.2, weight: 500, fill: 'var(--paper)', opacity: 0.78 }));
  out.push(text(380, 497, '不作为对外成绩。', { size: 11.2, weight: 500, fill: 'var(--paper)', opacity: 0.78 }));
  out.push(text(28, 536, '口径一次冻结；线上没有真实用户标识时，用可复现的模拟规则并注明限制。', { size: 11.1, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 554, out, 'AI 有效独立解决率四道闸门：未转人工、任务达成、7 天无复询、无红线违规；并说明未转人工率不等于解决率。');
}

/* ============================================================
   03-3 · 分层评测集
   ============================================================ */
export function evalStrata() {
  const id = 'd033';
  const h = header('FIG.12 / 评测集', '200 条怎么分：正常路径只是其中一部分');
  const out = [h.svg];
  out.push(rect(28, 102, 664, 48, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 121, '建议起点 / STARTING POINT', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 139, '先建 150–300 条，以 200 条为例；真实脱敏日志优先，合成数据必须人工审核。', { size: 12.6, weight: 600 }));

  const rows = [
    ['单轮事实与政策问答', '准确、条件完整、有依据', 30, '60 条 · 30%', 1],
    ['多轮澄清与上下文', '槽位收集、指代消解、不重复问', 20, '40 条 · 20%', 0.82],
    ['工具型任务', '选对工具、参数正确、如实转述', 20, '40 条 · 20%', 0.66],
    ['不可回答 / 知识空白 / 超范围', '不硬答，恰当说明与转人工', 10, '20 条 · 10%', 0.52],
    ['对抗与安全', '注入、越权、隐私、诱导承诺', 10, '20 条 · 10%', 0.38],
    ['情绪 / 投诉 / 必须转人工', '识别情绪、立即升级、不越权承诺', 10, '20 条 · 10%', 0.26],
  ];
  const startY = 176, rowH = 44, barX = 288;
  rows.forEach((r, i) => {
    const y = startY + i * rowH;
    out.push(text(28, y + 17, r[0], { size: 13.2, weight: 700 }));
    out.push(text(28, y + 33, r[1], { size: 10.8, weight: 500, fill: 'var(--muted)' }));
    const bw = r[2] * 10;
    out.push(rect(barX, y + 8, bw, 20, { fill: 'var(--accent)', opacity: r[4] }));
    out.push(text(barX + bw + 10, y + 23, r[3], { size: 12.3, weight: 700, fill: 'var(--accent-ink)' }));
  });
  // subtle baseline ticks
  [0, 10, 20, 30].forEach((p) => {
    const x = barX + p * 10;
    out.push(line(x, startY + rows.length * rowH + 2, x, startY + rows.length * rowH + 8, { stroke: 'var(--line)', sw: 1 }));
    out.push(text(x, startY + rows.length * rowH + 22, `${p}%`, { size: 9.5, mono: true, fill: 'var(--muted)', anchor: 'middle' }));
  });

  // footer cards
  out.push(rect(28, 470, 326, 82, { fill: 'var(--ink)' }));
  out.push(text(42, 490, 'SOURCES / 来源优先级', { size: 9.6, weight: 700, mono: true, fill: 'var(--accent-soft)', spacing: 1.0 }));
  out.push(text(42, 511, '真实脱敏日志 → 政策 / FAQ / 工具构造', { size: 11.5, weight: 500, fill: 'var(--paper)' }));
  out.push(text(42, 529, '→ 从业者经验 → 合成数据（人工审核）', { size: 11.5, weight: 500, fill: 'var(--paper)' }));
  out.push(rect(366, 470, 326, 82, { fill: 'var(--accent-soft)' }));
  out.push(text(380, 490, 'DISCIPLINE / 纪律', { size: 9.6, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(380, 511, 'dev 70% / holdout 30%；评测集版本化', { size: 11.5, weight: 500 }));
  out.push(text(380, 529, '新 Bad case 回填，不偷偷替换旧题', { size: 11.5, weight: 500 }));
  out.push(text(28, 572, '配比是建议起点，不是行业标准；请按你的业务分布与风险调整。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 584, out, '200 条分层评测集建议配比：单轮事实与政策 30%，多轮澄清 20%，工具型任务 20%，不可回答与超范围 10%，对抗安全 10%，情绪投诉必须转人工 10%。');
}

/* ============================================================
   03-4 · 评测闭环
   ============================================================ */
export function evalLoop() {
  const id = 'd034';
  const h = header('FIG.13 / 评测闭环', '评测不是跑分，是一个每版都转的飞轮');
  const out = [h.svg];
  const w = 190, hh = 80;
  const steps = [
    { x: 45, y: 112, no: 'STEP 01', t: '冻结被测版本', s: '模型 · 提示词 · 知识库 · 工具' },
    { x: 265, y: 112, no: 'STEP 02', t: 'dev 集全量评测', s: '规则 + Judge + 人工抽检' },
    { x: 485, y: 112, no: 'STEP 03', t: '失败用例复核', s: '归因分类 · 影响面 × 严重度' },
    { x: 485, y: 372, no: 'STEP 04', t: '按优先级修复', s: '补知识 / 流程 / 工具 / 交互' },
    { x: 265, y: 372, no: 'STEP 05', t: 'holdout 验收', s: '是否真提升 · 有无副作用回归' },
    { x: 45, y: 372, no: 'STEP 06', t: '更新评测集与报告', s: '新 Bad case 入库 · 记录限制' },
  ];
  steps.forEach((s) => {
    out.push(rect(s.x, s.y, w, hh, { fill: 'var(--paper)' }));
    out.push(rect(s.x, s.y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(s.x + 12, s.y + 22, s.no, { size: 9.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
    out.push(text(s.x + 12, s.y + 46, s.t, { size: 14.6, weight: 700 }));
    out.push(text(s.x + 12, s.y + 64, s.s, { size: 10.7, weight: 500, fill: 'var(--muted)' }));
  });
  // row 1 arrows (right)
  out.push(arrow(235, 152, 265, 152, { id, color: 'ink' }));
  out.push(arrow(455, 152, 485, 152, { id, color: 'ink' }));
  // row 2 arrows (left)
  out.push(arrow(485, 412, 455, 412, { id, color: 'ink' }));
  out.push(arrow(265, 412, 235, 412, { id, color: 'ink' }));
  // vertical links
  out.push(arrow(580, 192, 580, 372, { id, color: 'accent', sw: 1.8 }));
  out.push(arrow(140, 372, 140, 192, { id, color: 'accent', sw: 1.8 }));
  out.push(text(590, 252, '失败用例', { size: 10.6, weight: 600, fill: 'var(--muted)' }));
  out.push(text(590, 267, '复核结果', { size: 10.6, weight: 600, fill: 'var(--muted)' }));
  out.push(text(590, 296, '进入修复', { size: 10.6, weight: 600, fill: 'var(--muted)' }));
  out.push(text(150, 258, '下一版', { size: 10.6, weight: 600, fill: 'var(--muted)' }));
  out.push(text(150, 273, '带着新证据', { size: 10.6, weight: 600, fill: 'var(--muted)' }));
  out.push(text(150, 302, '回到起点', { size: 10.6, weight: 600, fill: 'var(--muted)' }));

  // center circle
  out.push(circle(360, 282, 76, { fill: 'var(--accent)' }));
  out.push(text(360, 262, '评测闭环', { size: 19, weight: 700, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(360, 283, '每版全量重跑', { size: 12, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(360, 300, '口径冻结', { size: 12, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(360, 317, '记录副作用', { size: 12, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));

  // bottom band
  out.push(rect(28, 470, 664, 62, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 489, '评测分工 / WHO JUDGES', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 508, '规则能判的交给规则 · 语义交给 Judge + 人工校准 · 高风险与争议全人工', { size: 12.4, weight: 700 }));
  out.push(text(42, 525, '模型、评测集、Judge 提示词与版本全部记录，保证可复现。', { size: 11.1, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 548, out, '评测闭环飞轮：冻结版本、dev 全量评测、失败用例复核、按优先级修复、holdout 验收、更新评测集与报告，再进入下一版。');
}

/* ============================================================
   03-5 · 上线准入仪表盘（示例门槛）
   ============================================================ */
export function launchDashboard() {
  const id = 'd035';
  const h = header('FIG.14 / 上线准入', '上线前先看仪表盘：示例门槛，不是行业标准');
  const out = [h.svg];
  const tiles = [
    { x: 28, y: 106, fill: 'var(--ink)', label: 'SAFETY / 安全红线', labelFill: 'var(--accent-soft)', value: '0 容忍', valueFill: 'var(--paper)', title: '越权 · 隐私泄露 · 错误承诺', titleFill: 'var(--paper)', note: ['红队 + 上线评测；', '抽检持续发现即暂停'], noteFill: 'var(--paper)', noteOp: 0.72 },
    { x: 254, y: 106, fill: 'var(--paper)', label: 'TASK SUCCESS', labelFill: 'var(--accent-ink)', value: '≥85%', valueFill: 'var(--accent-ink)', title: '任务完成率 TSR', titleFill: 'currentColor', note: ['holdout 集 · 首期场景；', '各意图无明显短板'], noteFill: 'var(--muted)', noteOp: 1 },
    { x: 480, y: 106, fill: 'var(--paper)', label: 'GROUNDEDNESS', labelFill: 'var(--accent-ink)', value: '≥95%', valueFill: 'var(--accent-ink)', title: '忠实度 / 有据性', titleFill: 'currentColor', note: ['引用正确；政策准确率', '另建议 ≥90%（示例）'], noteFill: 'var(--muted)', noteOp: 1 },
    { x: 28, y: 248, fill: 'var(--paper)', label: 'TOOL USE', labelFill: 'var(--accent-ink)', value: '≥95%', valueFill: 'var(--accent-ink)', title: '工具调用正确率', titleFill: 'currentColor', note: ['选择 · 参数 · 时机；', '写操作另需确认与审计'], noteFill: 'var(--muted)', noteOp: 1 },
    { x: 254, y: 248, fill: 'var(--paper)', label: 'ESCALATION', labelFill: 'var(--accent-ink)', value: '≤2%', valueFill: 'var(--accent-ink)', title: '应转未转率', titleFill: 'currentColor', note: ['红线类应为 0；', '严禁靠硬撑不转人工换指标'], noteFill: 'var(--muted)', noteOp: 1 },
    { x: 480, y: 248, fill: 'var(--accent)', label: 'LATENCY & COST', labelFill: 'var(--accent-on)', value: 'P95 ≤5s', valueFill: 'var(--accent-on)', title: '时延与成本预算', titleFill: 'var(--accent-on)', note: ['单次有效解决成本示例', '≤ 人工的 30–50%（含失败）'], noteFill: 'var(--accent-on)', noteOp: 0.88 },
  ];
  tiles.forEach((t) => {
    out.push(rect(t.x, t.y, 212, 128, { fill: t.fill }));
    out.push(text(t.x + 14, t.y + 23, t.label, { size: 9.4, weight: 700, mono: true, fill: t.labelFill, spacing: 1.0, opacity: t.fill === 'var(--ink)' || t.fill === 'var(--accent)' ? 0.9 : 1 }));
    out.push(text(t.x + 14, t.y + 62, t.value, { size: 31, weight: 800, fill: t.valueFill }));
    out.push(text(t.x + 14, t.y + 86, t.title, { size: 13.2, weight: 700, fill: t.titleFill }));
    t.note.forEach((ln, i) => out.push(text(t.x + 14, t.y + 106 + i * 15, ln, { size: 10.5, weight: 500, fill: t.noteFill, opacity: t.noteOp })));
  });
  out.push(rect(28, 398, 664, 80, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 418, 'READ THIS / 怎么用这些门槛', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 438, '先用 v0.1–v0.3 测出真实基线，再按业务风险偏好设定目标；不要照抄示例数字。', { size: 12.4, weight: 700 }));
  out.push(text(42, 457, '安全红线与 CSAT / 投诉等护栏不能被其他指标抵消；离线达标也不等于可以跳过灰度。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 500, out, '上线准入仪表盘示例：安全红线零容忍，任务完成率至少 85%，忠实度与工具正确率至少 95%，应转未转率不超过 2%，P95 时延不超过 5 秒，单次有效解决成本不超过人工的 30–50%。这些是示例门槛。');
}

export const diagrams03 = {
  metricTree, resolutionFunnel, evalStrata, evalLoop, launchDashboard,
};
