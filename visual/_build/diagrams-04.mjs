import {
  text, rect, circle, line, arrow, svg, header, bullets, wrapLines,
} from './lib.mjs';

/* ============================================================
   04-1 · AI PRD 12 章结构
   ============================================================ */
export function prdMap() {
  const id = 'd041';
  const h = header('FIG.15 / AI PRD', '一份 AI PRD 的 12 个章节，分成四组问题');
  const out = [h.svg];
  const groups = [
    { x: 28, en: 'WHY', title: '为什么做', range: '01–03', fill: 'var(--ink)', color: 'var(--paper)', labelColor: 'var(--accent-soft)' },
    { x: 198, en: 'WHAT', title: '怎么做', range: '04–06', fill: 'var(--ink)', color: 'var(--paper)', labelColor: 'var(--accent-soft)' },
    { x: 368, en: 'PROOF', title: '怎么证明好', range: '07–09', fill: 'var(--accent)', color: 'var(--accent-on)', labelColor: 'var(--accent-on)', hot: true },
    { x: 538, en: 'LAUNCH', title: '怎么上线', range: '10–12', fill: 'var(--ink)', color: 'var(--paper)', labelColor: 'var(--accent-soft)' },
  ];
  const chapters = [
    [['01', '背景与问题', ['用户、场景、痛点、', '现状与基线']], ['02', '目标与非目标', ['业务目标、可衡量指标、', '明确不做的事']], ['03', '用户与任务', ['画像、典型任务、', '咨询意图分层']]],
    [['04', '方案概述', ['架构、主流程、', '兜底阶梯、多轮状态']], ['05', '知识与工具', ['来源、负责人、', '权限、失败处理']], ['06', '交互与体验', ['AI 标识、依据展示', '错误态、转人工入口']]],
    [['07', '评测与验收', ['评测集、Rubric、', '指标口径、准入阈值']], ['08', '安全隐私与兜底', ['禁止承诺、越权、', '脱敏、红队、交接包']], ['09', '非功能要求', ['时延、并发、可用性', '日志、成本预算']]],
    [['10', '上线与运营', ['灰度、看板、抽检', '回滚与周复盘']], ['11', '里程碑与分工', ['版本目标、负责人', '依赖与时间']], ['12', '风险假设与待决', ['事实 / 假设、验证方式', '决策人']]],
  ];
  groups.forEach((g, gi) => {
    out.push(rect(g.x, 102, 154, 68, { fill: g.fill }));
    out.push(text(g.x + 12, 123, g.en, { size: 9.6, weight: 700, mono: true, fill: g.labelColor, spacing: 1.0, opacity: gi === 2 ? 0.85 : 0.72 }));
    out.push(text(g.x + 142, 123, g.range, { size: 9.6, weight: 700, mono: true, fill: g.labelColor, anchor: 'end', opacity: gi === 2 ? 0.85 : 0.72 }));
    out.push(text(g.x + 12, 152, g.title, { size: 17.5, weight: 700, fill: g.color }));
    chapters[gi].forEach((c, ci) => {
      const cy = 180 + ci * 92;
      out.push(rect(g.x, cy, 154, 82, { fill: 'var(--paper)' }));
      out.push(text(g.x + 12, cy + 20, c[0], { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)' }));
      out.push(text(g.x + 36, cy + 20, c[1], { size: 13.2, weight: 700 }));
      c[2].slice(0, 2).forEach((ln, k) => out.push(text(g.x + 12, cy + 40 + k * 14, ln, { size: 10.2, weight: 500, fill: 'var(--muted)' })));
    });
  });
  out.push(rect(28, 470, 664, 58, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 489, '差别 / AI PRD vs 普通 PRD', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 511, '普通 PRD 验收功能；AI PRD 验收可测量的质量、边界与风险。每条需求旁写清「如何验证」。', { size: 12.3, weight: 700 }));
  return svg(id, 548, out, 'AI PRD 的 12 个章节分为四组：为什么做（背景、目标、用户）、怎么做（方案、知识工具、交互）、怎么证明好（评测验收、安全兜底、非功能）、怎么上线（运营、里程碑、风险假设）。');
}

/* ============================================================
   04-2 · 三类访谈地图
   ============================================================ */
export function interviewMap() {
  const id = 'd042';
  const h = header('FIG.16 / 用户访谈', '只问真实经历：三类对象，各问三个关键问题');
  const out = [h.svg];
  out.push(rect(28, 98, 664, 40, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 123, '反例：「你想不想要 AI 客服？」  →  多问：「最近一次具体发生了什么，然后呢？」', { size: 12.4, weight: 600 }));

  const people = [
    {
      x: 28, en: 'BUYER', title: '买家', goal: '目标：还原一次真实求助过程', fill: 'var(--ink)', color: 'var(--paper)', labelColor: 'var(--accent-soft)',
      blocks: [
        ['01 / 过程', '最近一次找客服是什么时候、为什么？能从头讲一遍吗？'],
        ['02 / 卡点', '等了多久？哪一步最烦或最不放心？最后解决了吗？怎么算解决？'],
        ['03 / 边界', '哪些问题愿意直接问机器人？哪些一定要人工？转接怎样才可接受？'],
      ],
    },
    {
      x: 254, en: 'AGENT', title: '一线客服', goal: '目标：找出高频重复与交接信息', fill: 'var(--accent)', color: 'var(--accent-on)', labelColor: 'var(--accent-on)',
      blocks: [
        ['01 / 工作量', '最忙的班次主要在忙什么？哪些问题重复最多？大概各占多少？'],
        ['02 / 工具', '处理一个咨询要切哪些系统、做哪些步骤？最耗时的是哪一步？新人最易答错什么？'],
        ['03 / 人机协作', '希望 AI 先帮你做什么？最担心它添什么乱？交接时最需要哪些信息？'],
      ],
    },
    {
      x: 480, en: 'MANAGER', title: '主管 / 店主', goal: '目标：基线、成本、红线、维护机制', fill: 'var(--ink)', color: 'var(--paper)', labelColor: 'var(--accent-soft)',
      blocks: [
        ['01 / 业务与指标', '咨询量、渠道、排班如何？现在考核哪些指标，口径是什么？'],
        ['02 / 成本与红线', '人工成本、处理时长、投诉纠纷如何？什么错误绝对不能接受？'],
        ['03 / 运营机制', '知识由谁维护、多久更新？上线后谁抽检、谁决策预算？'],
      ],
    },
  ];
  const cardY = 154, cardH = 392;
  people.forEach((p) => {
    out.push(rect(p.x, cardY, 212, cardH, { fill: 'var(--paper)' }));
    out.push(rect(p.x, cardY, 212, 64, { fill: p.fill }));
    out.push(text(p.x + 14, cardY + 22, p.en, { size: 9.6, weight: 700, mono: true, fill: p.labelColor, spacing: 1.1, opacity: 0.86 }));
    out.push(text(p.x + 14, cardY + 49, p.title, { size: 18, weight: 700, fill: p.color }));
    wrapLines(p.goal, 180, 10.9).forEach((ln, k) => out.push(text(p.x + 14, cardY + 86 + k * 15, ln, { size: 10.9, weight: 600, fill: 'var(--muted)' })));
    p.blocks.forEach((b, bi) => {
      const by = cardY + 118 + bi * 92;
      out.push(text(p.x + 14, by, b[0], { size: 9.4, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 0.9 }));
      const lines = wrapLines(b[1], 176, 11.7);
      lines.forEach((ln, k) => out.push(text(p.x + 14, by + 20 + k * 16.2, ln, { size: 11.7, weight: 500 })));
    });
  });
  out.push(rect(28, 562, 664, 66, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 582, '访谈产出 / OUTPUT', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 601, '原话笔记 → 亲和图归类 → 画像 → 服务蓝图 → 基线表；事实与推断分开标注。', { size: 12.2, weight: 700 }));
  out.push(text(42, 618, '建议 2–3 位买家 + 1–2 位客服或主管；约不到就做二手研究并标注来源。', { size: 10.9, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 644, out, '三类用户访谈地图：对买家问真实求助过程、卡点与人工边界；对一线客服问工作量、工具切换与人机协作；对主管店主问业务指标、成本红线与运营机制。');
}

/* ============================================================
   04-3 · 10 分钟讲述时间轴
   ============================================================ */
export function pitchTimeline() {
  const id = 'd043';
  const h = header('FIG.17 / 面试讲述', '10 分钟讲清项目：时间怎么分，重点放哪');
  const out = [h.svg];
  const segs = [
    { x: 28, w: 166, time: '0:00–2:30', title: '问题与洞察', bullets: [['谁、什么场景、', '现状痛点与基线'], ['为什么选三类场景', '又砍掉了什么'], ['一条最关键的调研发现']] },
    { x: 194, w: 200, time: '2:30–5:30', title: '方案演示', bullets: [['真实运行 3 个场景：', '知识问答 / 工具查询 /', '必须转人工'], ['边演示边讲：', '为什么这样设计、边界在哪']] },
    { x: 394, w: 166, time: '5:30–8:00', title: '评测与迭代', bullets: [['评测集与 Rubric 怎么建'], ['一张前后对比表，', '别只报一个准确率'], ['一个 Bad case：', '归因 → 修复 → 副作用']], hot: true },
    { x: 560, w: 132, time: '8:00–10:00', title: '商业与反思', bullets: [['ROI 假设与', '灰度、回滚'], ['最大局限与', '个人项目标注'], ['真实业务', '先验证什么']] },
  ];
  segs.forEach((s) => {
    const hot = !!s.hot;
    out.push(text(s.x + 4, 104, s.time, { size: 10.5, weight: 700, mono: true, fill: hot ? 'var(--accent-ink)' : 'var(--muted)', spacing: 0.4 }));
    out.push(rect(s.x, 114, s.w, 42, { fill: hot ? 'var(--accent)' : 'var(--ink)' }));
    out.push(text(s.x + s.w / 2, 140, s.title, { size: 13.6, weight: 700, fill: hot ? 'var(--accent-on)' : 'var(--paper)', anchor: 'middle' }));
    out.push(rect(s.x, 172, s.w, 190, { fill: hot ? 'var(--accent)' : 'var(--paper)' }));
    out.push(text(s.x + 12, 193, hot ? 'SAY THIS / 重点' : 'SAY THIS', { size: 9.2, weight: 700, mono: true, fill: hot ? 'var(--accent-on)' : 'var(--accent-ink)', opacity: hot ? 0.82 : 1, spacing: 1.0 }));
    const b = bullets(s.x + 12, 220, s.bullets, { maxWidth: s.w - 24, size: 11.4, lineHeight: 16.5, gap: 4, indent: 10, fill: hot ? 'var(--accent-on)' : 'currentColor', bulletFill: hot ? 'var(--accent-on)' : 'var(--accent)' });
    out.push(b.svg);
  });
  out.push(rect(28, 384, 664, 68, { fill: 'var(--accent-soft)' }));
  out.push(text(42, 404, '讲述顺序 / STRUCTURE', { size: 9.8, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.0 }));
  out.push(text(42, 424, '结论 → 证据 → 取舍 → 局限；用判断串起功能，而不是罗列功能。', { size: 12.6, weight: 700 }));
  out.push(text(42, 441, '另备 2–3 分钟短版：背景 30 秒 + 演示 1 分钟 + 一个数据亮点 30 秒 + 局限 30 秒。', { size: 11.1, weight: 500, fill: 'var(--muted)' }));
  return svg(id, 470, out, '10 分钟面试案例讲述时间轴：0:00 到 2:30 问题与洞察，2:30 到 5:30 方案演示，5:30 到 8:00 评测与迭代，8:00 到 10:00 商业与反思。');
}

/* ============================================================
   04-4 · 第一周行动板
   ============================================================ */
export function firstWeekBoard() {
  const id = 'd044';
  const h = header('FIG.18 / 第一周', '七天开跑：每天一个可交付的小结果');
  const out = [h.svg];
  const days = [
    { en: 'MON', cn: '周一', title: '收集 JD 与建空间', items: [['收集 20 份目标岗位 JD'], ['写下为什么转、', '最担心什么']], out: '→ JD 表 + 文档空间' },
    { en: 'TUE', cn: '周二', title: '拆解与差距', items: [['拆 10–15 份 JD'], ['提取高频要求，', '填能力差距表']], out: '→ 能力差距表 v1' },
    { en: 'WED', cn: '周三', title: '跑通 API', items: [['注册并跑通大模型 API'], ['试一次工具调用'], ['记录时延、token', '与费用']], out: '→ API 实验记录' },
    { en: 'THU', cn: '周四', title: '锁定目标', items: [['锁定岗位与目标公司'], ['约 2–3 位访谈对象'], ['或加入商家 /', '客服社群']], out: '→ 目标清单 + 访谈邀约' },
    { en: 'FRI', cn: '周五', title: '选定品类', items: [['读项目方案 1–5 节'], ['选定店铺品类', '与数据来源'], ['记下可访谈的 2–3 人']], out: '→ 选题备注' },
    { en: 'SAT', cn: '周六', title: '计划 + 原型', items: [['写 12 周计划', '与固定时间块'], ['试做极简对话页 / 脚本']], out: '→ 计划 v1 + 最小原型' },
    { en: 'SUN', cn: '周日', title: '周报与调整', items: [['写第一份周报', '并公开发布'], ['按本周发现', '调整下周计划']], out: '→ 周报 #1' },
  ];
  const xs = [28, 198, 368, 538];
  const w = 154, hh = 164;
  days.forEach((d, i) => {
    const row = i < 4 ? 0 : 1;
    const col = i < 4 ? i : i - 4;
    const x = xs[col], y = row === 0 ? 100 : 280;
    out.push(rect(x, y, w, hh, { fill: 'var(--paper)' }));
    out.push(rect(x, y, w, 4, { fill: 'var(--accent)' }));
    out.push(text(x + 12, y + 24, `${d.en} / ${d.cn}`, { size: 10, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 0.9 }));
    out.push(text(x + 12, y + 48, d.title, { size: 14.8, weight: 700 }));
    const b = bullets(x + 12, y + 72, d.items, { maxWidth: 128, size: 10.9, lineHeight: 15.4, gap: 1.5, indent: 9 });
    out.push(b.svg);
    out.push(text(x + 12, y + hh - 12, d.out, { size: 10.2, weight: 700, fill: 'var(--accent-ink)' }));
  });
  // summary tile
  const x = xs[3], y = 280;
  out.push(rect(x, y, w, hh, { fill: 'var(--accent)' }));
  out.push(text(x + 12, y + 24, 'WEEK 01 / 本周最小成果', { size: 9.2, weight: 700, mono: true, fill: 'var(--accent-on)', opacity: 0.85, spacing: 0.8 }));
  out.push(text(x + 12, y + 50, '先跑起来', { size: 17, weight: 700, fill: 'var(--accent-on)' }));
  const b = bullets(x + 12, y + 78, ['JD 能力差距表', 'API + 工具调用', '1 位访谈对象 / 来源', '12 周计划 + 原型'], { maxWidth: 128, size: 11.1, lineHeight: 17, gap: 2, indent: 10, fill: 'var(--accent-on)', bulletFill: 'var(--accent-on)' });
  out.push(b.svg);
  return svg(id, 466, out, '第一周七天行动板：周一到周日每天一个小交付，最终产出 JD 能力差距表、API 与工具调用记录、访谈对象、12 周计划和最小原型。');
}

export const diagrams04 = {
  prdMap, interviewMap, pitchTimeline, firstWeekBoard,
};
