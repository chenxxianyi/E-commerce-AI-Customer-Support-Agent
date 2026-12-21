import {
  text, rect, circle, line, arrow, svg, header, para, bullets, tag, card, hlink, shadowlessNote,
} from './lib.mjs';

/* ============================================================
   INDEX · 四篇笔记的一条闭环
   ============================================================ */
export function handbookMap() {
  const id = 'idx-map';
  const h = header('HANDBOOK MAP / 图文手册', '四篇笔记，一条从学习到求职的闭环');
  const out = [h.svg];
  const cols = [
    { x: 28, no: '01', title: '学习路线', sub: '去哪 & 怎么走', items: ['定岗与拆 JD', '补齐四项能力', '12 周节奏'], deliver: ['能力差距表', '12 周计划'] },
    { x: 198, no: '02', title: '项目方案', sub: '做什么 & 不做什么', items: ['选三类场景', 'RAG + 只读工具', '转人工与护栏'], deliver: ['AI PRD', '可运行原型'] },
    { x: 368, no: '03', title: '评测体系', sub: '怎么证明变好了', items: ['北极星指标', '分层评测集', 'Bad case 闭环'], deliver: ['5 份评测报告', '上线准入与看板'], hot: true },
    { x: 538, no: '04', title: '执行模板', sub: '每周怎么落地', items: ['逐周执行清单', 'PRD / 访谈模板', '面试自答与演练'], deliver: ['作品集 · 演示', '面试故事'], },
  ];
  const y = 106, w = 154, hh = 300;
  for (const c of cols) {
    const hot = !!c.hot;
    const titleColor = hot ? 'var(--accent-on)' : 'currentColor';
    const bodyColor = hot ? 'var(--accent-on)' : 'currentColor';
    const mutedColor = hot ? 'var(--accent-on)' : 'var(--muted)';
    out.push(rect(c.x, y, w, hh, { fill: hot ? 'var(--accent)' : 'var(--paper)' }));
    if (!hot) out.push(rect(c.x, y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(c.x + 14, y + 46, c.no, { size: 34, weight: 800, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--grey-2)', opacity: hot ? 0.78 : 1 }));
    out.push(text(c.x + 14, y + 86, c.title, { size: 19, weight: 700, fill: titleColor }));
    out.push(text(c.x + 14, y + 108, c.sub, { size: 11.5, weight: 500, fill: mutedColor }));
    let by = y + 146;
    for (const it of c.items) {
      out.push(rect(c.x + 14, by - 9, 4, 4, { fill: hot ? 'var(--accent-on)' : 'var(--accent)' }));
      out.push(text(c.x + 25, by, it, { size: 12.5, weight: 500, fill: bodyColor }));
      by += 25;
    }
    out.push(text(c.x + 14, y + hh - 52, '交付物', { size: 10, weight: 700, mono: true, fill: mutedColor, spacing: 1.1 }));
    c.deliver.forEach((d, i) => out.push(text(c.x + 14, y + hh - 32 + i * 17, d, { size: 11.5, weight: 600, fill: hot ? 'var(--accent-on)' : 'var(--accent-ink)' })));
    if (c.x < 538) {
      for (let k = 0; k < 3; k++) {
        const ax = c.x + w + 4 + k * 4;
        out.push(line(ax, y + 142 + k * 8, ax + 4, y + 146 + k * 8, { stroke: 'var(--muted)', sw: 1.6, cap: 'round' }));
      }
    }
  }
  out.push(rect(28, 430, 664, 48, { fill: 'var(--ink)' }));
  out.push(text(360, 460, '最终交付：一份能讲清问题、判断、取舍与数据的作品集，而不是一个只会聊天的 Demo。', { size: 13.5, weight: 600, fill: 'var(--paper)', anchor: 'middle' }));
  return svg(id, 500, out, '四篇图文笔记的闭环关系：学习路线、项目方案、评测体系、执行模板，最终输出作品集。');
}

/* ============================================================
   01-1 · 角色跃迁
   ============================================================ */
export function roleShift() {
  const id = 'd011';
  const h = header('FIG.01 / 角色跃迁', '技术是底座，产品判断才是新的杠杆');
  const out = [h.svg];
  const y = 108, hh = 248;

  // left card
  out.push(rect(28, y, 228, hh, { fill: 'var(--paper)' }));
  out.push(rect(28, y, 228, 4, { fill: 'var(--accent)' }));
  out.push(text(44, y + 32, 'NOW / 全栈工程师', { size: 10.5, weight: 700, mono: true, fill: 'var(--muted)', spacing: 1.2 }));
  out.push(text(44, y + 72, '把东西做出来', { size: 23, weight: 700 }));
  const b1 = bullets(44, y + 112, ['系统设计与架构', 'API / 数据建模', '快速原型验证', '与研发同频沟通'], { maxWidth: 190 });
  out.push(b1.svg);
  out.push(text(44, y + hh - 22, '优势：可行性判断 + 动手能力', { size: 11.5, weight: 600, fill: 'var(--accent-ink)' }));

  // right card
  out.push(rect(464, y, 228, hh, { fill: 'var(--ink)' }));
  out.push(text(480, y + 32, 'NEXT / AI 产品经理', { size: 10.5, weight: 700, mono: true, fill: 'var(--paper)', opacity: 0.62, spacing: 1.2 }));
  out.push(text(480, y + 72, '让对的东西变好', { size: 23, weight: 700, fill: 'var(--paper)' }));
  const b2 = bullets(480, y + 112, ['定义问题与优先级', '设计评测与指标', '算清成本与 ROI', '管住风险与上线'], { maxWidth: 190, fill: 'var(--paper)', bulletFill: 'var(--accent-soft)' });
  out.push(b2.svg);
  out.push(text(480, y + hh - 22, '对业务结果负责', { size: 11.5, weight: 600, fill: 'var(--accent-soft)' }));

  // center transitions
  out.push(text(360, 138, '三种思维转变', { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)', anchor: 'middle', spacing: 1.2 }));
  const shifts = [
    { label: '交付功能 → 交付结果', fill: 'var(--accent)' },
    { label: '确定性软件 → 概率性系统', fill: 'var(--ink)' },
    { label: '自己做主 → 对业务负责', fill: 'var(--ink)' },
  ];
  shifts.forEach((s, i) => {
    const sy = 152 + i * 60;
    out.push(rect(276, sy, 168, 48, { fill: s.fill }));
    out.push(text(360, sy + 29, s.label, { size: 12.5, weight: 600, fill: s.fill === 'var(--accent)' ? 'var(--accent-on)' : 'var(--paper)', anchor: 'middle' }));
  });

  // bottom band
  out.push(rect(28, 384, 664, 44, { fill: 'var(--accent-soft)' }));
  out.push(text(360, 411, '目标岗位：AI 应用产品经理 · 智能客服产品经理 · Agent 产品经理', { size: 13.5, weight: 700, anchor: 'middle' }));
  return svg(id, 452, out, '从全栈工程师到 AI 产品经理的角色跃迁图：左侧是做出来的能力，右侧是定义、评测、成本与风险，中间是三种思维转变。');
}

/* ============================================================
   01-2 · 能力模型 2×2
   ============================================================ */
export function capabilityModel() {
  const id = 'd012';
  const h = header('FIG.02 / 能力模型', '四块能力，拼成一个能独立负责 AI 应用的 PM');
  const out = [h.svg];
  const cards = [
    { x: 28, y: 104, tag: 'A / 产品基本功与商业分析', title: '定义对的问题', items: ['用户研究 · 服务蓝图', '优先级与范围取舍', '单位经济模型与 ROI'], proof: '证明物：立项一页纸 + AI PRD' },
    { x: 366, y: 104, tag: 'B / 大模型与 Agent 技术素养', title: '判断可行方案', items: ['Prompt · RAG · 工具调用', 'Agent 循环与失败模式', '时延、成本与模型选型'], proof: '证明物：一页技术选型说明' },
    { x: 28, y: 304, tag: 'C / 数据与评测  ·  核心差异化', title: '证明真的变好', items: ['分层评测集与 Rubric', '规则 + Judge + 人工校准', 'Bad case 归因与回归'], proof: '证明物：5 份评测报告 + 归因库', hot: true },
    { x: 366, y: 304, tag: 'D / 落地、运营与治理', title: '可控地上线', items: ['转人工与人工兜底', '隐私、越权与合规', '灰度、监控与回滚'], proof: '证明物：上线运营方案 + 看板' },
  ];
  const w = 326, hh = 186;
  for (const c of cards) {
    const hot = !!c.hot;
    const titleFill = hot ? 'var(--accent-on)' : 'currentColor';
    const bodyFill = hot ? 'var(--accent-on)' : 'currentColor';
    const kickFill = hot ? 'var(--accent-on)' : 'var(--muted)';
    const proofFill = hot ? 'var(--accent-on)' : 'var(--accent-ink)';
    out.push(rect(c.x, c.y, w, hh, { fill: hot ? 'var(--accent)' : 'var(--paper)' }));
    if (!hot) out.push(rect(c.x, c.y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(c.x + 18, c.y + 32, c.tag, { size: 10.5, weight: 700, mono: true, fill: kickFill, opacity: hot ? 0.85 : 1, spacing: 1.0 }));
    out.push(text(c.x + 18, c.y + 68, c.title, { size: 22, weight: 700, fill: titleFill }));
    const b = bullets(c.x + 18, c.y + 104, c.items, { maxWidth: 290, size: 12.5, fill: bodyFill, bulletFill: hot ? 'var(--accent-on)' : 'var(--accent)' });
    out.push(b.svg);
    out.push(text(c.x + 18, c.y + hh - 16, c.proof, { size: 11.5, weight: 600, fill: proofFill }));
  }
  out.push(rect(28, 506, 664, 44, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 524, '边界感：不必成为算法工程师', { size: 11, weight: 700, mono: true, fill: 'var(--accent-ink)' }));
  out.push(text(42, 541, '不需要训练模型、推导反向传播、手写推理框架；必须懂技术边界，能把技术翻译成业务取舍。', { size: 12.5, weight: 500 }));
  return svg(id, 570, out, 'AI 产品经理四项能力模型：产品基本功、技术素养、数据与评测、落地治理，其中评测能力是核心差异化。');
}

/* ============================================================
   01-3 · 12 周路线
   ============================================================ */
export function twelveWeeks() {
  const id = 'd013';
  const h = header('FIG.03 / 12 周路线', '四个阶段，三道不能跳的关卡');
  const out = [h.svg];
  const phases = [
    { x: 28, range: 'W1–W2', title: '认知与选方向', sub: '定方向 · 补基础 · 看行业', items: ['拆 20 份目标 JD', '跑通 API 与工具', '讲清 RAG / Agent', '竞品表 + 差距表'], deliver: ['差距表 · 竞品表', '最小原型'] },
    { x: 198, range: 'W3–W5', title: '发现与定义', sub: '访谈 · 选题 · 评测先行', items: ['访谈与基线数据', '服务蓝图 + 意图分层', '优先级矩阵 + ROI', 'PRD + 评测集'], deliver: ['基线 · PRD v0.1', '150–300 条评测集'] },
    { x: 368, range: 'W6–W9', title: '构建与评测', sub: '每版只验证一个假设', items: ['v0.1 裸模型基线', 'v0.2 加 RAG', 'v0.3 加只读工具', 'v0.4 护栏 + 红队'], deliver: ['4 份评测报告', '红队 + 上线准入'] },
    { x: 538, range: 'W10–W12', title: '体验与求职', sub: '从可用到可讲述', items: ['用户测试与 v0.5', '灰度与监控看板', '成本与 ROI 复算', '作品集与面试演练'], deliver: ['作品集 · 演示视频', '简历 + 30 道自答'] },
  ];
  const y = 104, w = 154, hh = 260;
  phases.forEach((p, idx) => {
    out.push(rect(p.x, y, w, hh, { fill: 'var(--paper)' }));
    out.push(rect(p.x, y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(p.x + 14, y + 32, p.range, { size: 11.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 0.8 }));
    out.push(text(p.x + 14, y + 62, p.title, { size: 17.5, weight: 700 }));
    out.push(text(p.x + 14, y + 82, p.sub, { size: 10.8, weight: 500, fill: 'var(--muted)' }));
    let by = y + 112;
    for (const it of p.items) {
      out.push(rect(p.x + 14, by - 8, 4, 4, { fill: 'var(--accent)' }));
      out.push(text(p.x + 24, by, it, { size: 11.8, weight: 500 }));
      by += 24;
    }
    out.push(text(p.x + 14, y + hh - 44, '交付', { size: 9.5, weight: 700, mono: true, fill: 'var(--muted)', spacing: 1.1 }));
    p.deliver.forEach((d, i) => out.push(text(p.x + 14, y + hh - 26 + i * 16, d, { size: 10.8, weight: 600, fill: 'var(--accent-ink)' })));
  });

  const gates = [
    ['GATE 01 · W5', '没评测集，不进入大规模编码', '先有 PRD 与 150–300 条分层评测集'],
    ['GATE 02 · W9', '没红队与准入，不把 demo 当产品', '红线、越权、隐私、转人工都要验证'],
    ['GATE 03 · W12', '不能脱稿讲清取舍与数据 = 未完成', '作品集 + 10 分钟讲述 + 如实标注'],
  ];
  gates.forEach((g, i) => {
    const gx = 28 + i * 226, gy = 378, gw = 212, gh = 82;
    out.push(rect(gx, gy, gw, gh, { fill: 'var(--ink)' }));
    out.push(text(gx + 14, gy + 22, g[0], { size: 10, weight: 700, mono: true, fill: 'var(--accent-soft)', spacing: 1.1 }));
    out.push(text(gx + 14, gy + 46, g[1], { size: 12.5, weight: 700, fill: 'var(--paper)' }));
    out.push(text(gx + 14, gy + 67, g[2], { size: 10.8, weight: 400, fill: 'var(--paper)', opacity: 0.72 }));
  });
  return svg(id, 500, out, '12 周学习路线：认知与选方向、发现与定义、构建与评测、体验与求职四个阶段，以及第 5、9、12 周的三道过关门槛。');
}

/* ============================================================
   01-4 · 求职证据链
   ============================================================ */
export function evidenceChain() {
  const id = 'd014';
  const h = header('FIG.04 / 作品与求职', '把项目做成证据链，而不是做成一个 demo');
  const out = [h.svg];
  const nodes = [
    { title: '问题与基线', items: ['谁的问题与基线？', '访谈原话与痛点'] },
    { title: '方案与取舍', items: ['PRD 写清范围', '为什么做 / 不做'] },
    { title: '评测与迭代', items: ['评测集与前后对比', 'Bad case 归因'], hot: true },
    { title: '成本与上线', items: ['ROI 假设与区间', '灰度与回滚看板'] },
    { title: '表达与面试', items: ['作品集 · 简历', '脱稿讲清项目'] },
  ];
  const y = 110, w = 116, hh = 164;
  nodes.forEach((n, i) => {
    const x = 28 + i * 137;
    const hot = !!n.hot;
    out.push(rect(x, y, w, hh, { fill: hot ? 'var(--accent)' : 'var(--paper)' }));
    out.push(text(x + 12, y + 28, `0${i + 1}`, { size: 20, weight: 800, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--accent-ink)', opacity: hot ? 0.85 : 1 }));
    out.push(text(x + 12, y + 60, n.title, { size: 14.5, weight: 700, fill: hot ? 'var(--accent-on)' : 'currentColor' }));
    const b = bullets(x + 12, y + 92, n.items, { maxWidth: 100, size: 10.8, fill: hot ? 'var(--accent-on)' : 'currentColor', bulletFill: hot ? 'var(--accent-on)' : 'var(--accent)', lineHeight: 16, gap: 4, indent: 9 });
    out.push(b.svg);
    if (i < nodes.length - 1) {
      out.push(arrow(x + w + 4, y + 82, x + w + 17, y + 82, { id, color: 'ink', sw: 1.5 }));
    }
  });
  out.push(rect(28, 304, 664, 50, { fill: 'var(--ink)' }));
  out.push(text(360, 325, '面试官想看到的不是功能清单，而是：问题 → 判断 → 证据 → 取舍 → 局限。', { size: 13.3, weight: 600, fill: 'var(--paper)', anchor: 'middle' }));
  out.push(rect(28, 372, 664, 52, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 392, 'FEEDBACK LOOP / 反馈回路', { size: 10, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.1 }));
  out.push(text(42, 413, '每次被拒、被追问 → 回填能力差距表 → 补证据 / 补能力 → 再投递。', { size: 12.5, weight: 500 }));
  return svg(id, 446, out, '求职证据链：问题与基线、方案与取舍、评测与迭代、成本与上线、表达与面试，以及被拒后的反馈回路。');
}

export const diagrams = {
  handbookMap, roleShift, capabilityModel, twelveWeeks, evidenceChain,
};
