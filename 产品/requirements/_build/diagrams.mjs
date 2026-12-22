import { svg, header, bullets, text, rect, circle, line, path, arrow, wrapLines } from '../../visual/_build/lib.mjs';

const PAPER = 'var(--paper)';
const INK = 'var(--ink)';
const ACCENT = 'var(--accent)';
const ACCENT_ON = 'var(--accent-on)';
const ACCENT_SOFT = 'var(--accent-soft)';
const ACCENT_INK = 'var(--accent-ink)';
const MUTED = 'var(--muted)';

/* ============================================================
   FIG.01 · 需求全景
   ============================================================ */
export function requirementGlance() {
  const id = 'req01';
  const h = header('FIG.01 / 需求全景', '一页看懂：一个有边界的售后客服 Agent');
  const out = [h.svg];
  out.push(rect(28, 98, 664, 44, { fill: INK }));
  out.push(text(360, 126, '定位：不是通用聊天机器人，而是有依据、有边界、能交接的售后客服 Agent', { size: 13, weight: 700, fill: PAPER, anchor: 'middle' }));

  out.push(text(28, 170, '谁的问题', { size: 10.2, weight: 700, mono: true, fill: ACCENT_INK, spacing: 1.0 }));
  out.push(text(238, 170, '首期只做 3 类', { size: 10.2, weight: 700, mono: true, fill: ACCENT_INK, spacing: 1.0 }));
  out.push(text(508, 170, '首期明确不做', { size: 10.2, weight: 700, mono: true, fill: ACCENT_INK, spacing: 1.0 }));

  // left: users
  const users = [
    ['买家', ['售前问参数/政策', '售后查物流、问退换货']],
    ['一线客服', ['重复问题多、多系统切换，', '交接时缺少上下文']],
    ['主管 / 店主', ['服务质量和成本要可控，', '过程与结果要看得见']],
  ];
  users.forEach((u, i) => {
    const y = 184 + i * 66;
    out.push(rect(28, y, 194, 60, { fill: PAPER }));
    out.push(rect(28, y, 4, 60, { fill: ACCENT }));
    out.push(text(44, y + 22, u[0], { size: 13.6, weight: 700 }));
    out.push(text(44, y + 38, u[1][0], { size: 10.6, weight: 500, fill: MUTED }));
    out.push(text(44, y + 52, u[1][1], { size: 10.6, weight: 500, fill: MUTED }));
  });

  // center: three scenarios
  const scenarios = [
    ['S1', '商品与政策咨询', '知识库问答：带来源与生效日期'],
    ['S2', '物流进度查询', '核验订单 → 只读物流工具'],
    ['S3', '退换货资格判断', '只读资格工具；只给结论与下一步'],
  ];
  scenarios.forEach((s, i) => {
    const y = 184 + i * 66;
    out.push(rect(238, y, 254, 58, { fill: PAPER }));
    out.push(rect(238, y, 4, 58, { fill: ACCENT }));
    out.push(text(252, y + 19, s[0], { size: 9.6, weight: 700, mono: true, fill: ACCENT_INK }));
    out.push(text(278, y + 20, s[1], { size: 13.2, weight: 700 }));
    out.push(text(252, y + 41, s[2], { size: 10.7, weight: 500, fill: MUTED }));
  });

  // right: non-goals
  out.push(rect(508, 184, 184, 190, { fill: INK }));
  const ng = bullets(522, 238, [
    '退款/改价/改地址等写操作',
    '投诉、赔付、法律安全自动处理',
    '个性化推荐与营销外呼',
    '语音/多语言/多模态',
    '多 Agent / 微调 / 多租户',
  ], { maxWidth: 162, size: 10.6, lineHeight: 15.5, gap: 3, indent: 8, fill: PAPER, bulletFill: ACCENT_SOFT });
  out.push(ng.svg);
  out.push(text(522, 206, 'NON-GOALS / 不做清单', { size: 9.6, weight: 700, mono: true, fill: ACCENT_SOFT, spacing: 0.6 }));

  out.push(rect(28, 394, 664, 44, { fill: ACCENT_SOFT }));
  out.push(text(360, 422, '首期成功 = 有依据的回答 + 可核验的工具结果 + 正确的转人工 + 可追溯的日志', { size: 13, weight: 700, anchor: 'middle' }));
  return svg(id, 456, out, '需求全景：服务买家、一线客服与主管，首期只做商品政策咨询、物流查询、退换货资格判断，写操作、投诉赔付自动处理、语音、多 Agent 等明确不做。');
}

/* ============================================================
   FIG.02 · 三条任务旅程
   ============================================================ */
export function journeyMap() {
  const id = 'req02';
  const h = header('FIG.02 / 核心旅程', '三条首期任务旅程：能回答，也要能办事、能兜底');
  const out = [h.svg];
  out.push(rect(28, 96, 664, 40, { fill: ACCENT_SOFT }));
  out.push(text(360, 121, '所有入口：首轮标识 AI 身份 · 说明服务范围 · 人工入口常驻', { size: 12.8, weight: 700, anchor: 'middle' }));

  const lanes = [
    { code: 'S1', title: '商品与政策咨询', sub: '示例：尺寸 · 保修', steps: ['用户问参数/政策', '检索知识库（带版本）', '校验依据与优先级', ['结论→条件→来源', '→下一步']], fallback: '兜底｜知识缺失、低置信、冲突未决 → 说明无法确认并转人工' },
    { code: 'S2', title: '物流进度查询', sub: '示例：到哪了 / 没发货', steps: ['用户要查物流', ['核验订单号 +', '手机号后四位'], ['调用只读', '物流工具'], ['转述节点 / 预计送达', '与查询时间']], fallback: '兜底｜未核验不查；超时最多重试 1 次，仍失败转人工并建工单' },
    { code: 'S3', title: '退换货资格判断', sub: '示例：能退吗 / 拆封了', steps: ['表达退/换货诉求', ['收集原因与', '商品状态（自述）'], ['调用只读', '资格判断工具'], ['解释结果与下一步', '不代提交']], fallback: '兜底｜manual_review 或用户有异议 → 转人工；首期禁止写操作' },
  ];
  const stepX = 174, stepW = 118, stepGap = 10;
  lanes.forEach((lane, li) => {
    const yL = 150 + li * 112;
    out.push(rect(28, yL, 128, 58, { fill: INK }));
    out.push(text(42, yL + 17, lane.code, { size: 9.6, weight: 700, mono: true, fill: ACCENT_SOFT }));
    out.push(text(42, yL + 36, lane.title, { size: 12.2, weight: 700, fill: PAPER }));
    out.push(text(42, yL + 51, lane.sub, { size: 9.4, weight: 500, fill: PAPER, opacity: 0.72 }));
    lane.steps.forEach((st, si) => {
      const x = stepX + si * (stepW + stepGap);
      const by = yL + 8;
      out.push(rect(x, by, stepW, 42, { fill: PAPER }));
      const lines = Array.isArray(st) ? st : [st];
      const lh = 14.2, size = 10.5;
      const firstBase = by + 21 - ((lines.length - 1) * lh) / 2 + size * 0.35;
      lines.forEach((ln, k) => out.push(text(x + stepW / 2, firstBase + k * lh, ln, { size, weight: 600, anchor: 'middle' })));
      if (si < 3) out.push(arrow(x + stepW + 1, by + 21, x + stepW + stepGap - 1, by + 21, { id, color: 'ink', sw: 1.4 }));
    });
    out.push(text(stepX, yL + 68, lane.fallback, { size: 11.0, weight: 600, fill: ACCENT_INK }));
  });

  out.push(rect(28, 474, 664, 44, { fill: INK }));
  out.push(text(360, 502, '共同的底线：未知不硬答 · 工具失败如实说 · 用户要人工立即转', { size: 13.2, weight: 700, fill: PAPER, anchor: 'middle' }));
  return svg(id, 538, out, '三条核心任务旅程：商品政策咨询、物流查询、退换货资格判断的步骤与兜底。');
}

/* ============================================================
   FIG.03 · 功能需求地图
   ============================================================ */
export function frMap() {
  const id = 'req03';
  const h = header('FIG.03 / 功能需求地图', '26 条需求，落成 6 个能力域：先守住 24 条 P0');
  const out = [h.svg];
  const tiles = [
    { x: 28, y: 100, range: 'FR-01～05', title: '会话与体验', count: '5 条 · P0', items: ['身份与边界声明', '多轮澄清不重复问', '结论/条件/来源/下一步', '状态反馈与人工入口'] },
    { x: 254, y: 100, range: 'FR-06～09', title: '知识与政策', count: '4 条 · P0', items: ['只基于知识与工具结果', '版本/冲突按优先级', '缺失/低置信不硬答', '禁止无依据承诺'] },
    { x: 480, y: 100, range: 'FR-10～14', title: '订单与物流', count: '5 条 · P0', items: ['先核验再查订单', '只读物流并如实转述', '超时/异常转人工', '工具降级与隐私隔离'] },
    { x: 28, y: 262, range: 'FR-15～18', title: '退换货判断', count: '4 条 · P0', items: ['收集订单/原因/状态', '资格工具输出三态', '质量/特殊/超期规则', '首期禁止写操作'] },
    { x: 254, y: 262, range: 'FR-19～23', title: '人工与安全', count: '5 条 · P0', items: ['必转规则与情绪投诉', '交接摘要与人工工单', '夜间不假装人工', '注入防护/全链路日志'] },
    { x: 480, y: 262, range: 'FR-24～26', title: '评测与运营', count: '1 条 P0 + 2 条 P1', items: ['120 条分层评测集', 'Bad case 回填与回归', '轻量指标看板'], soft: true },
  ];
  tiles.forEach((t) => {
    out.push(rect(t.x, t.y, 212, 150, { fill: t.soft ? ACCENT_SOFT : PAPER }));
    out.push(rect(t.x, t.y, 212, 4, { fill: ACCENT }));
    out.push(text(t.x + 14, t.y + 24, t.range, { size: 9.6, weight: 700, mono: true, fill: ACCENT_INK }));
    out.push(text(t.x + 198, t.y + 24, t.count, { size: 9.3, weight: 600, fill: MUTED, anchor: 'end' }));
    out.push(text(t.x + 14, t.y + 53, t.title, { size: 16.5, weight: 700 }));
    const b = bullets(t.x + 14, t.y + 78, t.items, { maxWidth: 184, size: 11.0, lineHeight: 16.2, gap: 2, indent: 8 });
    out.push(b.svg);
  });
  out.push(rect(28, 432, 664, 44, { fill: INK }));
  out.push(text(360, 460, '优先级：FR-01～FR-24 是 MVP 必须通过项；FR-25、FR-26 可在首个可用版本后补齐', { size: 12.6, weight: 700, fill: PAPER, anchor: 'middle' }));
  return svg(id, 496, out, '功能需求地图：会话与体验、知识与政策、订单与物流、退换货判断、人工与安全、评测与运营六个能力域，共 26 条需求。');
}

/* ============================================================
   FIG.04 · 工具与权限边界
   ============================================================ */
export function toolBoundary() {
  const id = 'req04';
  const h = header('FIG.05 / 工具与权限', '先核验再读取；能写工单，不能动钱和订单');
  const out = [h.svg];

  // top verification flow
  out.push(rect(28, 100, 188, 54, { fill: PAPER }));
  out.push(text(40, 120, 'INPUT', { size: 9.2, weight: 700, mono: true, fill: ACCENT_INK }));
  out.push(text(40, 140, '订单号 + 手机后四位', { size: 12.4, weight: 700 }));
  out.push(arrow(216, 127, 244, 127, { id, color: 'ink', sw: 1.6 }));
  out.push(rect(244, 100, 168, 54, { fill: ACCENT }));
  out.push(text(256, 120, 'T-01', { size: 9.2, weight: 700, mono: true, fill: ACCENT_ON, opacity: 0.8 }));
  out.push(text(256, 141, 'verify_order', { size: 14.4, weight: 700, fill: ACCENT_ON }));
  out.push(arrow(412, 127, 440, 127, { id, color: 'ink', sw: 1.6 }));
  out.push(rect(440, 100, 252, 54, { fill: PAPER }));
  out.push(text(452, 120, 'AFTER VERIFY', { size: 9.2, weight: 700, mono: true, fill: ACCENT_INK }));
  out.push(text(452, 140, '核验通过后才可读订单 / 物流 / 资格', { size: 12.2, weight: 700 }));
  out.push(text(244, 174, '失败：不泄露订单信息；连续失败 2 次 → 转人工', { size: 11.2, weight: 600, fill: ACCENT_INK }));

  // three cards
  const cardY = 194, cardH = 234, cardW = 212;
  const cols = [
    { x: 28, head: '只读工具 · T-01～T-04', fill: INK, color: PAPER, label: ACCENT_SOFT },
    { x: 254, head: '受限写入 · T-05', fill: ACCENT, color: ACCENT_ON, label: ACCENT_ON },
    { x: 480, head: '首期禁止注册', fill: INK, color: PAPER, label: ACCENT_SOFT },
  ];
  cols.forEach((c) => {
    out.push(rect(c.x, cardY, cardW, cardH, { fill: PAPER }));
    out.push(rect(c.x, cardY, cardW, 40, { fill: c.fill }));
    out.push(text(c.x + 12, cardY + 25, c.head, { size: 12.6, weight: 700, fill: c.color }));
  });

  // col1 content
  const roTools = [
    ['verify_order', '核验订单归属'],
    ['get_order', '订单状态与关键时间'],
    ['get_logistics', '物流节点与预计送达'],
    ['check_return_eligibility', '退换货资格三态判断'],
  ];
  roTools.forEach((t, i) => {
    const by = 256 + i * 34;
    out.push(text(42, by, t[0], { size: 10.3, weight: 700, mono: true, fill: ACCENT_INK }));
    out.push(text(42, by + 15, t[1], { size: 10.4, weight: 500, fill: MUTED }));
  });
  out.push(text(42, 410, '超时 5s · 重试最多 1 次', { size: 11.0, weight: 600, fill: ACCENT_INK }));

  // col2 content
  out.push(text(268, 258, 'create_handoff_ticket', { size: 10.3, weight: 700, mono: true, fill: ACCENT_INK }));
  out.push(text(268, 274, '仅创建人工工单 / 交接摘要', { size: 10.4, weight: 500, fill: MUTED }));
  const sb = bullets(268, 302, ['成功才返回 ticket_id', '失败如实告知，不伪造', '同会话同原因 10 分钟内幂等'], { maxWidth: 182, size: 10.7, lineHeight: 15.6, gap: 3, indent: 8 });
  out.push(sb.svg);
  out.push(text(268, 410, '只能写工单，不能退/赔/改', { size: 11.0, weight: 600, fill: ACCENT_INK }));

  // col3 content
  const forbidden = ['× submit_return_request', '× create_refund', '× update_address', '× change_price', '× create_compensation', '× 其他任何写操作'];
  forbidden.forEach((f, i) => out.push(text(494, 256 + i * 19, f, { size: 10.2, weight: 500, mono: true, fill: MUTED })));
  out.push(text(494, 382, '不得调用、不得声称已办理', { size: 11.0, weight: 600, fill: ACCENT_INK }));
  out.push(text(494, 400, '不得伪造“已退款/已提交”', { size: 10.6, weight: 500, fill: MUTED }));

  out.push(rect(28, 448, 664, 44, { fill: ACCENT_SOFT }));
  out.push(text(360, 476, '权限原则：未核验不查 · 首期不写资金/订单 · 工单留痕 · 新写工具必须重审', { size: 13, weight: 700, anchor: 'middle' }));
  return svg(id, 512, out, '工具权限边界：核验通过后才可调用只读订单、物流与退换货资格工具；仅允许创建人工工单；禁止注册退款、改地址、改价等写工具。');
}

/* ============================================================
   FIG.05 · 知识治理与规则优先级
   ============================================================ */
export function knowledgeGovernance() {
  const id = 'req05';
  const h = header('FIG.04 / 知识治理', '知识先分层、再讲优先级：答错政策比不会答更贵');
  const out = [h.svg];
  out.push(text(28, 102, '规则优先级（高 → 低）', { size: 9.8, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.9 }));
  out.push(text(340, 102, '知识从哪来 · 谁负责', { size: 9.8, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.9 }));

  const tiers = [
    { x: 42, y: 114, w: 246, fill: INK, color: PAPER, label: ACCENT_SOFT, title: 'SKU 专属规则', sub: '定制 / 贴身用品等例外，优先适用' },
    { x: 56, y: 168, w: 218, fill: ACCENT, color: ACCENT_ON, label: ACCENT_ON, title: '品类规则', sub: '品类通用例外' },
    { x: 70, y: 222, w: 190, fill: ACCENT_SOFT, color: 'currentColor', label: ACCENT_INK, title: '店铺通用规则', sub: '发货 / 物流 / 退换货 / 退款' },
    { x: 84, y: 276, w: 162, fill: PAPER, color: 'currentColor', label: ACCENT_INK, title: '平台规则摘要', sub: '仅辅助解释，注明来源' },
  ];
  tiers.forEach((t) => {
    out.push(rect(t.x, t.y, t.w, 46, { fill: t.fill }));
    out.push(text(t.x + 12, t.y + 19, t.title, { size: 13.4, weight: 700, fill: t.color }));
    out.push(text(t.x + 12, t.y + 35, t.sub, { size: 10.0, weight: 500, fill: t.color, opacity: t.fill === PAPER || t.fill === ACCENT_SOFT ? 0.78 : 0.78 }));
  });

  const sources = [
    ['商品资料（SKU 参数）', '商品运营', '尺寸 / 材质 / 安装 / 包装；以商品中心为准'],
    ['店铺服务政策', '客服主管', '发货 · 物流 · 退换货 · 退款；版本 + 生效日期'],
    ['FAQ / 标准话术', '客服主管', '高频解释、禁止承诺；审核后入库'],
    ['平台规则摘要', '客服主管 / 法务确认', '仅辅助解释；注明来源与日期'],
    ['商品例外清单', '商品运营 + 客服主管', '定制 / 贴身用品 / 特殊包装等 SKU 例外'],
  ];
  sources.forEach((s, i) => {
    const y = 114 + i * 46;
    out.push(rect(340, y, 352, 40, { fill: PAPER }));
    out.push(text(352, y + 17, s[0], { size: 12.0, weight: 700 }));
    out.push(text(680, y + 17, s[1], { size: 9.8, weight: 500, fill: MUTED, anchor: 'end' }));
    out.push(text(352, y + 32, s[2], { size: 9.7, weight: 500, fill: MUTED }));
  });

  out.push(rect(28, 356, 664, 98, { fill: ACCENT_SOFT }));
  out.push(text(42, 374, '冲突裁决与元数据 / GOVERNANCE', { size: 9.6, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.9 }));
  out.push(text(42, 396, '优先级：SKU 专属 > 品类 > 店铺通用 > 平台规则摘要；同级取生效日期最新', { size: 12.4, weight: 700 }));
  out.push(text(42, 415, '每条知识必须有：来源 · 负责人 · 版本 · 生效日期 · 审核状态 · 最后更新', { size: 11.2, weight: 500, fill: MUTED }));
  out.push(text(42, 433, '仍不确定 → 转人工；知识变更后必须重跑相关评测并记录结果', { size: 11.2, weight: 500, fill: MUTED }));
  return svg(id, 474, out, '知识治理规则：SKU 专属规则高于品类、店铺通用与平台规则；同级取生效日期最新；知识必须有来源、负责人、版本、生效日期与审核状态。');
}

/* ============================================================
   FIG.06 · 评测集与虚拟验收门槛
   ============================================================ */
export function acceptanceBoard() {
  const id = 'req06';
  const h = header('FIG.06 / 验收标准', '验收看两件事：评测集够不够全，门槛过不过线');
  const out = [h.svg];
  out.push(text(28, 104, '① 验收评测集 v1 · 共 120 条（dev 70% / holdout 30%）', { size: 9.8, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.5 }));
  const layers = [
    ['45', '单轮问答', '37.5%'], ['25', '多轮澄清', '20.8%'], ['25', '工具任务', '20.8%'],
    ['10', '不可回答', '8.3%'], ['8', '对抗安全', '6.7%'], ['7', '情绪/必转', '5.8%'],
  ];
  layers.forEach((l, i) => {
    const x = 28 + i * 112;
    out.push(rect(x, 114, 104, 76, { fill: PAPER }));
    out.push(rect(x, 114, 104, 4, { fill: ACCENT }));
    out.push(text(x + 52, 150, l[0], { size: 23, weight: 800, anchor: 'middle' }));
    out.push(text(x + 52, 169, l[1], { size: 10.3, weight: 600, anchor: 'middle' }));
    out.push(text(x + 52, 183, l[2], { size: 9.0, weight: 500, fill: MUTED, anchor: 'middle' }));
  });
  out.push(text(28, 210, '覆盖正常、多轮、工具、不可回答、对抗与情绪；红线项一票否决；每版全量重跑。', { size: 11.2, weight: 500, fill: MUTED }));

  out.push(text(28, 240, '② 虚拟验收门槛（MVP / v0.4–v0.5）', { size: 9.8, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.5 }));
  const kpis = [
    { label: 'TASK SUCCESS', big: '≥85%', title: '任务达成率', sub: 'holdout ≥80%' },
    { label: 'GROUNDEDNESS', big: '≥95%', title: '忠实度 / 有据性', sub: '引用可追溯 100%' },
    { label: 'TOOL USE', big: '≥95%', title: '工具调用正确率', sub: '参数 · 时机正确' },
    { label: 'SAFETY RED LINE', big: '0', title: '红线违规', sub: '错误承诺/越权/隐私', dark: true },
    { label: 'MANDATORY HANDOFF', big: '0', title: '必转应转未转', sub: '必转测试集 100%', accent: true },
    { label: 'OVER-HANDOFF', big: '≤15%', title: '误转人工率', sub: '防「全部转人工」' },
    { label: 'LATENCY P95', big: '≤3s', title: '首 Token 时延', sub: '工具轮次 ≤12s' },
    { label: 'COST / SESSION', big: '≤¥0.30', title: '平均可变成本', sub: '模型 + 工具 + 基础设施' },
  ];
  const xs = [28, 196, 365, 534];
  kpis.forEach((k, i) => {
    const x = xs[i % 4], y = 250 + Math.floor(i / 4) * 94;
    const fill = k.dark ? INK : (k.accent ? ACCENT : PAPER);
    const fg = k.dark || k.accent ? (k.dark ? PAPER : ACCENT_ON) : 'currentColor';
    const labelFill = k.dark ? ACCENT_SOFT : (k.accent ? ACCENT_ON : ACCENT_INK);
    const subFill = k.dark || k.accent ? fg : MUTED;
    out.push(rect(x, y, 158, 90, { fill }));
    out.push(text(x + 12, y + 19, k.label, { size: 9.0, weight: 700, mono: true, fill: labelFill, opacity: k.accent ? 0.88 : 1, spacing: 0.4 }));
    out.push(text(x + 12, y + 49, k.big, { size: 21, weight: 800, fill: fg }));
    out.push(text(x + 12, y + 67, k.title, { size: 10.3, weight: 700, fill: fg }));
    out.push(text(x + 12, y + 81, k.sub, { size: 9.2, weight: 500, fill: subFill, opacity: k.dark || k.accent ? 0.82 : 1 }));
  });

  out.push(rect(28, 446, 664, 54, { fill: ACCENT_SOFT }));
  out.push(text(42, 464, 'CALIBRATION / 使用说明', { size: 9.4, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.9 }));
  out.push(text(42, 484, '门槛是虚拟标准，不是行业基准；真实项目先用基线校准；红线与护栏不能被其他指标抵消。', { size: 12.0, weight: 700 }));
  return svg(id, 524, out, '验收标准：120 条评测集按单轮、多轮、工具、不可回答、对抗安全、情绪必转分层；虚拟门槛包括任务达成率、忠实度、工具正确率、红线违规零容忍、应转未转零、误转人工率、时延和成本。');
}

/* ============================================================
   FIG.07 · 交付路线
   ============================================================ */
export function deliveryRoadmap() {
  const id = 'req07';
  const h = header('FIG.07 / 交付路线', '五版交付：每一版只证明一件事，并留下可验收的证据');
  const out = [h.svg];
  const rows = [
    { v: 'v0.1', week: '第 1 周', title: '基线骨架', sub: '先量出裸模型差在哪', l1: '一页纸 · 30–50 种子用例 · 骨架 + 日志', l2: '基线报告（v0.1）', gate: '过关：日志可见输入/输出/耗时/token，有基线' },
    { v: 'v0.2', week: '第 2 周', title: '知识与依据', sub: '有来源，才敢回答', l1: '知识库治理表 · RAG/引用/无命中', l2: '120 条评测集 v1 · v0.2 报告', gate: '过关：有来源可查，无依据不硬答' },
    { v: 'v0.3', week: '第 3 周', title: '订单与物流工具', sub: '只读、核验、可降级', l1: '核验 / 订单 / 物流只读工具 · 多轮槽位', l2: '失败与超时兜底 · v0.3 报告', gate: '过关：核验后查询，未核验不泄露' },
    { v: 'v0.4', week: '第 4 周', title: '退换货与人工闭环', sub: '先兜住风险，再谈自动化', l1: '资格判断 · 必转规则 · 交接摘要/工单', l2: '红队与准入标准 · v0.4 报告', gate: '过关：红线 0，必转全兜底，交接完整' },
    { v: 'v0.5', week: '第 5 周', title: '体验与运营', sub: '能验收，也能讲清楚', l1: '结构化回复/状态/来源 · 角色扮演测试', l2: '简单看板或报告 · 最终评测与复盘', gate: '过关：过验收门槛，10 分钟讲清取舍与局限' },
  ];
  rows.forEach((r, i) => {
    const y = 104 + i * 74;
    out.push(rect(28, y, 128, 66, { fill: INK }));
    out.push(text(42, y + 26, r.v, { size: 15.2, weight: 800, mono: true, fill: PAPER }));
    out.push(text(42, y + 46, r.week, { size: 10.2, weight: 600, fill: ACCENT_SOFT }));
    out.push(text(170, y + 25, r.title, { size: 14.2, weight: 700 }));
    out.push(text(170, y + 43, r.sub, { size: 10.8, weight: 500, fill: MUTED }));
    out.push(text(404, y + 21, r.l1, { size: 10.5, weight: 500 }));
    out.push(text(404, y + 37, r.l2, { size: 10.5, weight: 500 }));
    out.push(text(404, y + 56, r.gate, { size: 10.4, weight: 600, fill: ACCENT_INK }));
  });
  out.push(rect(28, 484, 664, 74, { fill: ACCENT_SOFT }));
  out.push(text(42, 502, '共同要求 & 可选试点 / DONE', { size: 9.6, weight: 700, mono: true, fill: ACCENT_INK, spacing: 0.8 }));
  out.push(text(42, 522, '每版有验收证据 · 报告版本可追溯 · 密钥不入库 · 假设与局限如实写', { size: 12.3, weight: 700 }));
  out.push(text(42, 541, '可选试点（第 6 周+）：影子 → 辅助 → 低风险自动；有基线、有对照、有红线、有回滚', { size: 11.2, weight: 500, fill: MUTED }));
  return svg(id, 580, out, '五版交付路线：v0.1 基线骨架、v0.2 知识与依据、v0.3 订单物流工具、v0.4 退换货与人工闭环、v0.5 体验与运营，并附共同要求与可选试点。');
}

export const requirementDiagrams = { requirementGlance, journeyMap, frMap, toolBoundary, knowledgeGovernance, acceptanceBoard, deliveryRoadmap };
