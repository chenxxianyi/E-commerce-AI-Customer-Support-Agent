import {
  text, rect, circle, line, path, arrow, svg, header, para, bullets, tag, wrapLines,
} from './lib.mjs';

/* ============================================================
   02-1 · 场景优先级矩阵（示意）
   ============================================================ */
export function scenarioMatrix() {
  const id = 'd021';
  const h = header('FIG.05 / 场景选择', '首期只打左上象限：高频、低风险、可验证');
  const out = [h.svg];
  const x0 = 104, y0 = 122, x1 = 684, y1 = 448, xc = 394, yc = 285;
  // plot areas
  out.push(rect(x0, y0, x1 - x0, y1 - y0, { fill: 'var(--paper)' }));
  out.push(rect(x0, y0, xc - x0, yc - y0, { fill: 'var(--accent-soft)' }));
  out.push(line(xc, y0, xc, y1, { stroke: 'var(--line)', sw: 1.2, dash: '3 4' }));
  out.push(line(x0, yc, x1, yc, { stroke: 'var(--line)', sw: 1.2, dash: '3 4' }));
  // axes
  out.push(line(84, 448, 84, 122, { stroke: 'currentColor', sw: 1.6 }).replace('/>', ` marker-end="url(#${id}-arrow)"/>`));
  out.push(line(104, 448, 692, 448, { stroke: 'currentColor', sw: 1.6 }).replace('/>', ` marker-end="url(#${id}-arrow)"/>`));
  out.push(`<g transform="rotate(-90 38 285)">${text(38, 285, '频 次', { size: 12.5, weight: 700, anchor: 'middle', spacing: 1 })}</g>`);
  out.push(text(74, 136, '高', { size: 11, weight: 600, fill: 'var(--muted)', anchor: 'end' }));
  out.push(text(74, 442, '低', { size: 11, weight: 600, fill: 'var(--muted)', anchor: 'end' }));
  out.push(text(108, 468, '低', { size: 11, weight: 600, fill: 'var(--muted)' }));
  out.push(text(680, 468, '高', { size: 11, weight: 600, fill: 'var(--muted)', anchor: 'end' }));
  out.push(text(394, 482, '风险 / 错误成本（越权 · 赔付 · 隐私 · 体验）', { size: 12, weight: 600, anchor: 'middle' }));

  // quadrant labels
  out.push(text(118, 144, '高频 · 低风险', { size: 10.5, weight: 700, fill: 'var(--accent-ink)', spacing: 0.8 }));
  out.push(text(118, 160, '首期做：RAG / 只读工具 / 可评测', { size: 11, weight: 600, fill: 'var(--accent-ink)' }));
  out.push(text(408, 144, '高频 · 高风险', { size: 10.5, weight: 700, fill: 'var(--muted)', spacing: 0.8 }));
  out.push(text(408, 160, '不做自动处理：转人工 / 谨慎评估', { size: 11, weight: 600, fill: 'var(--muted)' }));
  out.push(text(118, 302, '低频 · 低风险', { size: 10.5, weight: 700, fill: 'var(--muted)', spacing: 0.8 }));
  out.push(text(118, 318, '二期或不做：先保住核心闭环', { size: 11, weight: 600, fill: 'var(--muted)' }));
  out.push(text(408, 302, '低频 · 高风险', { size: 10.5, weight: 700, fill: 'var(--muted)', spacing: 0.8 }));
  out.push(text(408, 318, '直接转人工：后果不可承受', { size: 11, weight: 600, fill: 'var(--muted)' }));

  // pills: do now (accent)
  const doItems = [
    [124, 172, 152, '商品 / 政策咨询'],
    [124, 222, 136, '物流进度查询'],
    [268, 248, 112, '退换货资格判断'],
  ];
  for (const [x, y, w, label] of doItems) {
    out.push(rect(x, y, w, 34, { fill: 'var(--accent)' }));
    out.push(text(x + w / 2, y + 22, label, { size: 12.3, weight: 600, fill: 'var(--accent-on)', anchor: 'middle' }));
  }
  // high risk pills (ink)
  const risky = [
    [430, 178, 166, '投诉 / 赔付承诺'],
    [430, 226, 212, '改地址 / 改价 / 退款执行'],
    [430, 336, 176, '法律 / 监管 / 安全事件'],
    [430, 384, 150, '人身 / 产品安全'],
  ];
  for (const [x, y, w, label] of risky) {
    out.push(rect(x, y, w, 34, { fill: 'var(--ink)' }));
    out.push(text(x + w / 2, y + 22, label, { size: 12.3, weight: 600, fill: 'var(--paper)', anchor: 'middle' }));
  }
  // later pills (light gray)
  const later = [
    [124, 342, 176, '发票 / 保修 / 安装预约'],
    [124, 392, 148, '个性化推荐 / 搭配'],
  ];
  for (const [x, y, w, label] of later) {
    out.push(rect(x, y, w, 34, { fill: 'var(--paper-2)', stroke: 'var(--line)', sw: 1 }));
    out.push(text(x + w / 2, y + 22, label, { size: 12.3, weight: 600, anchor: 'middle' }));
  }
  out.push(text(104, 520, '示意：气泡位置是假设，不是调研数据。正式版本请用你的访谈、咨询量分布与风险清单重新排序。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 544, out, '电商客服场景优先级四象限：高频低风险的商品政策咨询、物流查询、退换货资格判断首期做；高风险投诉赔付和写操作首期转人工；低频低风险场景二期再评估。');
}

/* ============================================================
   02-2 · 最小 Agent 架构
   ============================================================ */
export function agentArchitecture() {
  const id = 'd022';
  const h = header('FIG.06 / 方案架构', '一个可控的 Agent：检索有据、工具只读、出口有闸');
  const out = [h.svg];

  const down = (x, y1, y2, color = 'ink', sw = 1.7) => out.push(arrow(x, y1, x, y2, { id, color, sw }));

  // buyer
  out.push(rect(110, 102, 280, 40, { fill: 'var(--ink)' }));
  out.push(text(250, 127, '买家 / Web 聊天窗', { size: 14, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  down(250, 142, 162);
  // session access
  out.push(rect(28, 164, 442, 56, { fill: 'var(--paper)' }));
  out.push(text(44, 187, '会话接入层', { size: 13.5, weight: 700 }));
  out.push(text(44, 205, '会话 ID · 用户 / 订单上下文 · 身份核验状态', { size: 11.5, fill: 'var(--muted)' }));
  down(250, 220, 238);
  // orchestrator
  out.push(rect(28, 240, 442, 168, { fill: 'var(--accent-soft)' }));
  out.push(text(44, 262, 'AGENT 编排层', { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.2 }));
  const chips = [
    [44, 278, '意图与风险路由', '先判是否转人工 / 超范围'],
    [252, 278, '槽位收集与澄清', '订单号 · 身份 · 诉求'],
    [44, 334, '知识检索 / 工具调用', '只查有依据的内容'],
    [252, 334, '组织回复', '结论 → 条件 → 依据 → 下一步'],
  ];
  for (const [x, y, t, s] of chips) {
    out.push(rect(x, y, 196, 46, { fill: 'var(--paper)' }));
    out.push(text(x + 12, y + 20, t, { size: 12.8, weight: 700 }));
    out.push(text(x + 12, y + 37, s, { size: 10.6, fill: 'var(--muted)' }));
  }
  // support column
  out.push(text(500, 252, '能力与数据', { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(rect(500, 262, 192, 58, { fill: 'var(--paper)' }));
  out.push(text(512, 283, '知识库 RAG', { size: 13, weight: 700 }));
  out.push(text(512, 299, '商品 · 政策 · FAQ', { size: 10.8, fill: 'var(--muted)' }));
  out.push(text(512, 313, '带来源与生效日期', { size: 10.4, fill: 'var(--muted)' }));
  out.push(rect(500, 330, 192, 76, { fill: 'var(--paper)' }));
  out.push(text(512, 351, '只读业务工具', { size: 13, weight: 700 }));
  out.push(text(512, 367, '订单核验 · 物流查询', { size: 10.8, fill: 'var(--muted)' }));
  out.push(text(512, 381, '退换货资格判断（只读）', { size: 10.8, fill: 'var(--muted)' }));
  out.push(text(512, 395, '写操作：首期不开放', { size: 10.4, weight: 600, fill: 'var(--accent-ink)' }));
  out.push(rect(500, 416, 192, 50, { fill: 'var(--paper)' }));
  out.push(text(512, 437, '会话状态 / 记忆', { size: 13, weight: 700 }));
  out.push(text(512, 452, '多轮上下文 · 槽位', { size: 10.8, fill: 'var(--muted)' }));
  // connectors
  out.push(arrow(470, 291, 500, 291, { id, color: 'muted', sw: 1.4 }));
  out.push(arrow(470, 360, 500, 360, { id, color: 'muted', sw: 1.4 }));
  out.push(path('M470 396 H486 V441 H500', { stroke: 'var(--muted)', sw: 1.4, markerEnd: `${id}-arrow-muted` }));
  // risk gate
  down(249, 408, 428);
  out.push(rect(28, 430, 442, 58, { fill: 'var(--accent)' }));
  out.push(text(44, 454, '风控与输出检查', { size: 14, weight: 700, fill: 'var(--accent-on)' }));
  out.push(text(44, 473, '依据 / 引用 · 权限 · 隐私脱敏 · 禁用承诺 · 情绪识别', { size: 11.5, weight: 500, fill: 'var(--accent-on)' }));
  // outputs
  out.push(arrow(134, 488, 134, 508, { id, color: 'ink' }));
  out.push(arrow(364, 488, 364, 508, { id, color: 'ink' }));
  out.push(rect(28, 510, 212, 68, { fill: 'var(--paper)' }));
  out.push(text(42, 534, '回复 / 澄清 / 确认', { size: 13.8, weight: 700 }));
  out.push(text(42, 552, '基于依据回答，展示来源', { size: 11.2, fill: 'var(--muted)' }));
  out.push(text(42, 568, '需要用户决定时先确认', { size: 11.2, fill: 'var(--muted)' }));
  out.push(rect(258, 510, 212, 68, { fill: 'var(--paper)' }));
  out.push(text(272, 534, '转人工交接包', { size: 13.8, weight: 700 }));
  out.push(text(272, 552, '摘要 · 订单上下文（脱敏）', { size: 11.2, fill: 'var(--muted)' }));
  out.push(text(272, 568, '已尝试步骤 · 未解决原因', { size: 11.2, fill: 'var(--muted)' }));
  // logs
  out.push(arrow(134, 578, 134, 598, { id, color: 'ink' }));
  out.push(arrow(364, 578, 364, 598, { id, color: 'ink' }));
  out.push(rect(28, 600, 442, 52, { fill: 'var(--ink)' }));
  out.push(text(44, 620, 'OBSERVABILITY / 可追溯', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-soft)', spacing: 1.1 }));
  out.push(text(44, 639, '全量日志 · 离线评测 · 线上看板：每版可回归、可抽检', { size: 12.3, weight: 600, fill: 'var(--paper)' }));
  // flywheel band
  out.push(rect(28, 672, 664, 52, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 691, 'FEEDBACK LOOP / 飞轮', { size: 10, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(text(42, 711, 'Bad case 复盘 → 补知识 / 改流程 / 修工具 → 回归评测 → 灰度上线，再收集。', { size: 12.4, weight: 600 }));
  return svg(id, 744, out, '电商客服 Agent 最小架构：买家经会话接入到 Agent 编排，调用知识库、只读业务工具和会话状态，经风控与输出检查后回复或转人工，全量日志进入评测与复盘飞轮。');
}

/* ============================================================
   02-3 · 兜底决策流程
   ============================================================ */
export function fallbackFlow() {
  const id = 'd023';
  const h = header('FIG.07 / 兜底策略', '先判风险，再谈回答：不确定时的五级退路');
  const out = [h.svg];
  const cx = 330;

  // start
  out.push(rect(210, 96, 240, 40, { fill: 'var(--ink)' }));
  out.push(text(cx, 121, '用户消息', { size: 14, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
  out.push(arrow(cx, 136, cx, 150, { id, color: 'ink' }));

  const diamond = (cy, lines) => {
    out.push(`<polygon points="${cx},${cy - 46} ${cx + 140},${cy} ${cx},${cy + 46} ${cx - 140},${cy}" style="fill:var(--paper)"/>`);
    lines.forEach((ln, i) => out.push(text(cx, cy + (lines.length === 1 ? 5 : (i === 0 ? -5 : 14)), ln, { size: 13.2, weight: 700, anchor: 'middle' })));
  };
  const offBox = (y, lines) => {
    out.push(rect(492, y, 200, 92, { fill: 'var(--ink)' }));
    lines.forEach((ln, i) => out.push(text(506, y + 24 + i * 17, ln, { size: i === 0 ? 13.5 : 11.3, weight: i === 0 ? 700 : 400, fill: 'var(--paper)', opacity: i === 0 ? 1 : 0.86 })));
  };
  const branch = (y, label, boxY, lines) => {
    out.push(arrow(470, y, 492, y, { id, color: 'accent', sw: 1.6 }));
    out.push(text(481, y - 8, label, { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)', anchor: 'middle' }));
    offBox(boxY, lines);
  };

  // D1
  diamond(196, ['高风险、投诉、赔付', '或用户明确要人工？']);
  branch(196, '是', 156, ['立即转人工', '不争辩、不过度解释', '不承诺超出政策的补偿']);
  out.push(arrow(cx, 242, cx, 274, { id, color: 'ink' }));
  out.push(text(cx + 10, 262, '否', { size: 10.5, weight: 700, mono: true, fill: 'var(--muted)' }));

  // D2
  diamond(320, ['诉求清晰，且属于', '首期三类场景？']);
  branch(320, '否', 274, ['先澄清，不硬答', '最多两轮：还缺什么信息？', '仍不清 / 超范围：', '如实说明并转人工']);
  out.push(arrow(cx, 366, cx, 398, { id, color: 'ink' }));
  out.push(text(cx + 10, 386, '是', { size: 10.5, weight: 700, mono: true, fill: 'var(--muted)' }));

  // D3
  diamond(444, ['知识命中 / 工具成功', '且答案有依据？']);
  branch(444, '否', 398, ['不硬答，先退一步', '如实说明不确定；', '工具失败最多重试 1 次，', '仍失败 → 转人工']);
  out.push(arrow(cx, 490, cx, 516, { id, color: 'ink' }));
  out.push(text(cx + 10, 506, '是', { size: 10.5, weight: 700, mono: true, fill: 'var(--muted)' }));

  // success action
  out.push(rect(130, 516, 400, 76, { fill: 'var(--accent)' }));
  out.push(text(cx, 545, '基于依据回答 / 引导下一步', { size: 15.5, weight: 700, fill: 'var(--accent-on)', anchor: 'middle' }));
  out.push(text(cx, 566, '需要用户决定时先确认；首期不代替用户执行写操作', { size: 11.6, weight: 500, fill: 'var(--accent-on)', anchor: 'middle' }));

  // bottom band
  out.push(rect(28, 620, 664, 78, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 641, 'ANYTIME ESCALATION / 任何一步都可转人工', { size: 10, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 0.9 }));
  out.push(text(42, 662, '用户明确要人工 · 情绪激烈 · 投诉 / 监管 / 安全 · 连续两轮未解决', { size: 12.6, weight: 700 }));
  out.push(text(42, 682, '交接包：意图 · 风险标签 · 订单上下文（脱敏）· 已尝试步骤 · 未解决原因', { size: 11.4, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 720, out, '客服 Agent 决策与兜底流程图：先判断高风险或用户要求人工，再判断是否清晰且在首期范围，再判断知识或工具是否有依据；每一步不确定都有澄清、说明、重试与转人工出口。');
}

/* ============================================================
   02-4 · 五版迭代阶梯
   ============================================================ */
export function iterationStairs() {
  const id = 'd024';
  const h = header('FIG.08 / 迭代路线', '五版原型：每一版只回答一个关键假设');
  const out = [h.svg];
  const base = 468;
  const steps = [
    { x: 28, top: 276, tag: 'v0.1 基线', hypo: ['裸提示词，模型', '能答对吗？'], metrics: ['政策准确率', '无依据承诺率'], n: '01' },
    { x: 160, top: 248, tag: 'v0.2 知识增强', hypo: ['加上 RAG，', '能否少乱答？'], metrics: ['忠实度 / 有据性', '检索命中率'], n: '02' },
    { x: 292, top: 220, tag: 'v0.3 工具闭环', hypo: ['加只读工具，', '任务能做成吗？'], metrics: ['任务完成率', '工具调用正确率'], n: '03' },
    { x: 424, top: 192, tag: 'v0.4 护栏兜底', hypo: ['风险闸门，', '能压住高危错误？'], metrics: ['红线违规率', '应转未转率'], n: '04' },
    { x: 556, top: 164, tag: 'v0.5 体验打磨', hypo: ['用户测试后，', '敢用、愿用吗？'], metrics: ['任务成功 / CSAT', '平均轮次'], n: '05' },
  ];
  steps.forEach((s) => {
    const w = 120;
    out.push(rect(s.x, s.top, w, base - s.top, { fill: 'var(--paper)' }));
    out.push(rect(s.x, s.top, w, 5, { fill: 'var(--accent)' }));
    out.push(rect(s.x + 12, s.top + 16, 96, 24, { fill: 'var(--ink)' }));
    out.push(text(s.x + 60, s.top + 33, s.tag, { size: 11, weight: 700, fill: 'var(--paper)', anchor: 'middle' }));
    out.push(text(s.x + 12, s.top + 62, '假设', { size: 9.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
    out.push(text(s.x + 12, s.top + 80, s.hypo[0], { size: 12.2, weight: 600 }));
    out.push(text(s.x + 12, s.top + 96, s.hypo[1], { size: 12.2, weight: 600 }));
    out.push(text(s.x + 12, s.top + 122, '重点指标', { size: 9.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
    out.push(text(s.x + 12, s.top + 140, s.metrics[0], { size: 11, weight: 500 }));
    out.push(text(s.x + 12, s.top + 156, s.metrics[1], { size: 11, weight: 500 }));
    out.push(text(s.x + 90, base - 14, s.n, { size: 28, weight: 800, mono: true, anchor: 'end', fill: 'var(--grey-2)' }));
  });
  out.push(line(20, base, 700, base, { stroke: 'currentColor', sw: 1.8 }));
  out.push(rect(28, 488, 664, 60, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 507, '迭代纪律 / DISCIPLINE', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(text(42, 524, '每版只改一个主要变量；同一评测集全量重跑；记录副作用，口径冻结。', { size: 12.3, weight: 600 }));
  out.push(text(42, 540, '反模式：一次改很多变量、只修个例不回归、为了指标好看中途改口径。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 568, out, '五版原型迭代阶梯：v0.1 裸模型基线、v0.2 加 RAG、v0.3 加只读工具、v0.4 护栏兜底、v0.5 体验打磨，每一版对应一个关键假设和重点指标。');
}

/* ============================================================
   02-5 · 灰度上线阶梯
   ============================================================ */
export function rolloutLadder() {
  const id = 'd025';
  const h = header('FIG.09 / 灰度上线', '自动化不是开关：五个阶段，一级一级赚来');
  const out = [h.svg];
  // exposure axis
  out.push(text(40, 112, '买家直接暴露度：低 → 高', { size: 11.5, weight: 600, fill: 'var(--accent-ink)' }));
  out.push(text(680, 112, '人工兜底始终保留', { size: 11.5, weight: 600, fill: 'var(--muted)', anchor: 'end' }));
  out.push(line(40, 128, 690, 128, { stroke: 'currentColor', sw: 1.4 }).replace('/>', ` marker-end="url(#${id}-arrow)"/>`));
  const stages = [
    { en: 'OFFLINE', title: '离线验收', items: ['全量评测集', '红队 + 人工评审', '买家不可见'], gate: ['达到上线准入标准'] },
    { en: 'SHADOW', title: '影子模式', items: ['AI 只给建议', '与人工答案对比', '买家不可见'], gate: ['建议可用；', '高风险漏判可控'] },
    { en: 'ASSIST', title: '辅助模式', items: ['人工编辑 AI 草稿', '再发送给买家', '买家间接看到'], gate: ['人工更省时，', '质量不下降'] },
    { en: 'AUTO', title: '低风险自动', items: ['仅三类低风险场景', '显著标识 AI', '人工入口常在'], gate: ['线上护栏稳定，', '抽检持续达标'], hot: true },
    { en: 'SCALE', title: '扩场景', items: ['一次只扩一变量', '保留回滚', '持续抽检复盘'], gate: ['新场景评测通过，', '且可回滚'] },
  ];
  const y = 152, w = 120, hh = 250;
  stages.forEach((s, i) => {
    const x = 28 + i * 132;
    const hot = !!s.hot;
    out.push(circle(x + 60, 128, 6, { fill: hot ? 'var(--accent)' : 'var(--ink)' }));
    out.push(rect(x, y, w, hh, { fill: hot ? 'var(--accent)' : 'var(--paper)' }));
    if (!hot) out.push(rect(x, y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(x + 12, y + 32, `0${i}`, { size: 22, weight: 800, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--accent-ink)', opacity: hot ? 0.85 : 1 }));
    out.push(text(x + 12, y + 61, s.en, { size: 9.5, weight: 700, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--muted)', opacity: hot ? 0.85 : 1, spacing: 1.1 }));
    out.push(text(x + 12, y + 85, s.title, { size: 15.5, weight: 700, fill: hot ? 'var(--accent-on)' : 'currentColor' }));
    const b = bullets(x + 12, y + 112, s.items, { maxWidth: 101, size: 10.9, lineHeight: 16.5, gap: 1, indent: 8, fill: hot ? 'var(--accent-on)' : 'currentColor', bulletFill: hot ? 'var(--accent-on)' : 'var(--accent)' });
    out.push(b.svg);
    out.push(text(x + 12, y + hh - 47, '进入下一阶段', { size: 9.4, weight: 700, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--muted)', opacity: hot ? 0.85 : 1, spacing: 0.8 }));
    const glines = s.gate.flatMap((g) => wrapLines(g, 98, 11));
    glines.forEach((ln, k) => out.push(text(x + 12, y + hh - 30 + k * 14, ln, { size: 11, weight: 700, fill: hot ? 'var(--accent-on)' : 'var(--accent-ink)' })));
  });
  out.push(rect(28, 426, 664, 62, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 445, 'ROLLBACK / 降级与回滚', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(text(42, 463, '红线违规 / 投诉激增 / 工具失败飙升 → 暂停相关意图 → 回滚上一稳定版本 → 人工接管。', { size: 12, weight: 600 }));
  out.push(text(42, 480, '保留日志与版本现场，24 小时内首轮复盘；修复后重走评测与灰度，不直接跳回全量。', { size: 11.2, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 508, out, '灰度上线五个阶段：离线验收、影子模式、辅助模式、低风险自动、扩场景；买家暴露度逐级升高，人工兜底始终保留，任何红线异常即暂停并回滚。');
}

export const diagrams02 = {
  scenarioMatrix, agentArchitecture, fallbackFlow, iterationStairs, rolloutLadder,
};
