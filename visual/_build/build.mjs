// Build annotation JSON files for render.mjs and prepare processed Markdown copies.
// Source docs stay untouched in docs/; copies live in visual/_build/src/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { diagrams as dIndex01 } from './diagrams-index-01.mjs';
import { diagrams02 } from './diagrams-02.mjs';
import { diagrams03 } from './diagrams-03.mjs';
import { diagrams04 } from './diagrams-04.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const outDir = resolve(root, 'visual');
const srcDir = resolve(here, 'src');
const annoDir = resolve(here, 'annotations');
for (const d of [srcDir, annoDir]) mkdirSync(d, { recursive: true });

const D = {
  ...dIndex01, ...diagrams02, ...diagrams03, ...diagrams04,
};

const DATE = '2026.12.21';

const docs = [
  {
    id: 'index',
    srcPath: resolve(here, 'index.md'),
    out: 'index.html',
    meta: {
      title: '电商智能客服 Agent · 图文实战手册',
      subtitle: '从全栈开发到 AI 产品经理：4 篇深度笔记、19 张信息图，把学习路线与项目落地一次讲清楚',
      author: 'AI 产品经理转行实战手册', date: DATE, reading_time: '约 12 分钟导读',
      tags: ['AI 产品经理', '电商客服', 'Agent', '转行'],
      hero_image: 'assets/hero-leaves.webp', theme: 'ikb', type: 'handbook', status: 'visual index',
    },
    upgrades: [
      {
        type: 'embed', diagram: 'handbookMap', anchor: '四篇文档不是四份阅读材料',
        label: 'OVERVIEW · 手册全景', caption: '四篇文档不是四份阅读材料，而是一条流水线：01 定方向和节奏，02 定义项目与方案，03 用评测把方案变成可信证据，04 把每周行动、PRD、访谈和面试串起来。建议先通读地图，再按 01 → 02 → 03 → 04 深入；做项目时四篇交叉回看。',
      },
      {
        type: 'summary-card', anchor: '## 推荐怎么读', label: '记住这五件事',
        items: [
          { title: '目标岗位', desc: '主攻 AI 应用 / 智能客服 / Agent 产品经理；技术是底座，不是限制。' },
          { title: '12 周节奏', desc: '交付物驱动；必须盯住第 5、9、12 周的三道关卡。' },
          { title: 'MVP 边界', desc: '首期只做商品政策问答、物流查询、退换货资格判断；写操作与投诉赔付转人工。' },
          { title: '核心证据', desc: '指标口径、分层评测集、五版前后对比与 Bad case 归因。' },
          { title: '诚实标注', desc: '个人项目、模拟店铺、示例门槛；不虚构线上量与生产业绩。' },
        ],
      },
    ],
  },
  {
    id: '01-roadmap',
    srcPath: resolve(root, 'docs/01-AI产品经理转行学习路线.md'),
    out: '01-roadmap.html',
    meta: {
      title: '从全栈开发到 AI 产品经理：12 周转行学习路线',
      subtitle: '先定方向，再补能力：用 12 周把工程优势转化为产品判断、评测证据与求职作品',
      author: 'AI 产品经理转行实战手册', date: DATE, reading_time: '约 18 分钟',
      tags: ['转行路线', 'AI 产品经理', '12 周', '能力模型'],
      hero_image: 'assets/hero-sync.webp', theme: 'ikb', type: 'handbook', status: 'guide 01',
    },
    upgrades: [
      {
        type: 'embed', diagram: 'roleShift', anchor: '### 1.1 目标岗位',
        label: 'FIG.01 · 角色跃迁', caption: '左边是已经具备的工程能力，右边是转产品后要负责的结果。你不用丢掉技术，真正要练的是三种转变：从交付功能到交付结果、从确定性系统到概率性系统、从自己做主到对业务负责。',
      },
      {
        type: 'aside', anchor: '### 1.1 目标岗位', title: '怎么用这篇',
        text: '先定目标岗位，再按路线推进。每两周围绕一个交付物自检；「看完课程」不算进度，「拿出 PRD、评测集或报告」才算。',
      },
      {
        type: 'embed', diagram: 'capabilityModel', anchor: '| 模块 | 你要能回答的问题 | 学到什么程度 | 不需要做的事 |',
        label: 'FIG.02 · 能力模型', caption: '四块能力缺一不可，其中 C「数据与评测」是全栈转 AI 产品经理最容易拉开差距、也最能建立可信度的一块。记住两条边界：不必成为算法工程师；必须懂技术边界，能把技术翻译成业务取舍。',
      },
      {
        type: 'embed', diagram: 'twelveWeeks', anchor: '### 阶段一：认知与选方向（第 1–2 周）',
        label: 'FIG.03 · 12 周路线', caption: '按每周 10–12 小时设计。时间可压缩或拉长，但三道关卡不能跳：第 5 周没有 PRD 与评测集，不进入大规模编码；第 9 周没有红队与上线准入，不把 demo 当产品；第 12 周不能脱稿讲清取舍与数据，就还没完成。',
      },
      {
        type: 'embed', diagram: 'evidenceChain', anchor: '### 7.1 案例作品集结构（建议 10–15 页文档 + 作品链接）',
        label: 'FIG.04 · 求职证据链', caption: '面试里真正有说服力的不是「我做了哪些功能」，而是这条证据链：从真实问题与基线出发，经过范围取舍、评测迭代、成本与上线方案，最后能表达出来。投递被拒或被追问时，把反馈回填到能力差距表，再补证据。',
      },
      {
        type: 'aside', anchor: '### 7.2 简历项目段模板（数字必须是你真实测得的）', title: '数字纪律',
        text: '简历模板里的 A/B/C/N/X 必须来自你的真实测量。没有数据就写清改动与评测方法；个人项目、模拟数据、示例门槛都要如实标注。',
      },
    ],
  },
  {
    id: '02-project',
    srcPath: resolve(root, 'docs/02-电商客服Agent项目实战方案.md'),
    out: '02-project.html',
    meta: {
      title: '电商智能客服 Agent：项目实战方案',
      subtitle: '先定义边界与验收，再写一行代码：三类场景、可控架构、兜底流程、五版迭代、ROI 与灰度上线',
      author: 'AI 产品经理转行实战手册', date: DATE, reading_time: '约 25 分钟',
      tags: ['项目实战', '电商客服', 'Agent', 'MVP'],
      hero_image: 'assets/hero-paper.webp', theme: 'ikb', type: 'handbook', status: 'guide 02',
    },
    upgrades: [
      {
        type: 'embed', diagram: 'scenarioMatrix', anchor: '### 4.1 场景优先级矩阵',
        label: 'FIG.05 · 场景四象限', caption: '横轴是风险/错误成本，纵轴是频次。首期集中在左上角蓝色区域：高频、低风险、有知识或只读工具支撑的商品/政策咨询、物流查询与退换货资格判断；投诉赔付、退款改价等高风险动作首期一律转人工。图中位置是示意，请用访谈、咨询量分布与风险清单重新排序。',
      },
      {
        type: 'aside', anchor: '1. 商品与店铺政策知识问答', title: '范围纪律',
        text: '首期只做能评测、能兜底、可回滚的场景。每想加一个功能，先问它验证哪个假设；答案说不清就放进非目标。工程投入每周不超过总时间 50%。',
      },
      {
        type: 'embed', diagram: 'agentArchitecture', anchor: '### 5.1 最小架构',
        label: 'FIG.06 · 最小架构', caption: '沿主链路看：买家消息先进入会话接入层，再交给 Agent 编排；编排层只调用知识库、只读工具与会话状态，所有输出都要经过风控闸门，最终走向正常回复或带上下文的转人工。全量日志进入离线评测和线上看板，Bad case 再回流到知识、流程与工具——这是持续迭代的飞轮。',
      },
      {
        type: 'embed', diagram: 'fallbackFlow', anchor: '**主流程**：问候并识别诉求',
        label: 'FIG.07 · 兜底决策流', caption: '决策顺序很重要：高风险或用户明确要人工，优先转人工；诉求不清先澄清；答案必须有知识或工具依据才回答。每一步「不确定」都有退路，而不是硬答。注意：本应转人工的用例被正确转人工，同样算任务达成；不要用强撑不转人工换取漂亮的未转人工率。',
      },
      {
        type: 'embed', diagram: 'iterationStairs', anchor: '| 版本 | 验证假设 | 主要改动 | 重点观察指标 | 可能结论 |',
        label: 'FIG.08 · 迭代阶梯', caption: '从 v0.1 基线到 v0.5 体验打磨，每一版只回答一个关键假设，并且全量重跑同一评测集。先用差基线证明后续改动的价值；每次修复记录副作用，防止修好一个坏例却弄坏三个好例。这里的高度只是表达递进关系，不代表真实数据。',
      },
      {
        type: 'aside', anchor: '假设：客服全成本时薪 ¥40', title: '面试提醒',
        text: 'ROI 示例只用于讲清算法。面试时先讲假设、公式与最敏感变量，再给区间；不要把示例数字说成真实业绩或行业基准。',
      },
      {
        type: 'embed', diagram: 'rolloutLadder', anchor: '| 阶段 | 做法 | 买家是否直接看到 AI 回复 | 进入下一阶段的条件（示例） |',
        label: 'FIG.09 · 灰度上线', caption: '自动化不是一次性全量开放：先在离线验收，再做影子模式和人工辅助模式，只有低风险意图才进入自动回复，最后才逐步扩场景。每升一级都要有准入条件；出现红线违规、投诉激增或工具故障飙升，就暂停、回滚、人工接管并复盘。',
      },
    ],
  },
  {
    id: '03-evaluation',
    srcPath: resolve(root, 'docs/03-评测与指标体系.md'),
    out: '03-evaluation.html',
    meta: {
      title: '评测与指标体系：把「感觉不错」变成可验证的证据',
      subtitle: '北极星口径、分层评测集、Rubric、Bad case 归因闭环与上线监控，一套可复用的 AI 产品评测方法',
      author: 'AI 产品经理转行实战手册', date: DATE, reading_time: '约 24 分钟',
      tags: ['评测体系', '指标体系', 'Rubric', 'Bad case'],
      hero_image: 'assets/hero-sync.webp', theme: 'ikb', type: 'handbook', status: 'guide 03',
    },
    upgrades: [
      {
        type: 'embed', diagram: 'metricTree', anchor: '### 1.1 指标树',
        label: 'FIG.10 · 指标树', caption: '业务北极星在顶端，五类指标分工不同：核心结果回答「创造了多少价值」，质量回答「解决得对不对」，体验与效率回答「用户感受如何」，护栏回答「绝不能变差的事有没有发生」，成本回答「花了多少钱」。看效率指标时必须同时看护栏指标，否则指标会被博弈。',
      },
      {
        type: 'embed', diagram: 'resolutionFunnel', anchor: '**为什么不用「未转人工率」或「机器人解决率」**',
        label: 'FIG.11 · 四道闸门', caption: 'AI 有效独立解决率要求同时通过四道闸门：未转人工、任务达成、7 天内同问题未复询、无红线违规，再除以纳入统计的有效 AI 会话。它比未转人工率严格得多，因为后者只度量会话有没有留在 AI 手里，可以被硬撑、乱答或拖住用户刷高。口径必须在评测前冻结。',
      },
      {
        type: 'aside', anchor: '### 1.3 指标字典（名称、公式、来源与陷阱）', title: '口径先于数据',
        text: '北极星与关键指标的口径要在评测前冻结：有效会话如何排除、任务达成由谁判定、7 日复询怎么算、红线包含哪些。中途改口径让数据变好，是自欺，也会让前后对比失效。',
      },
      {
        type: 'embed', diagram: 'evalStrata', anchor: '### 2.2 单条用例格式（示例，可存为 JSON/YAML/表格）',
        label: 'FIG.12 · 评测集配比', caption: '以 200 条为例的建议配比：单轮事实与政策 60 条、多轮澄清 40 条、工具型任务 40 条，不可回答、对抗安全、情绪投诉各 20 条。正常路径只占三成；长尾、无关问题、攻击与情绪场景必须有意留位置，否则评测好看、线上照样翻车。配比不是行业标准，按业务调整。',
      },
      {
        type: 'aside', anchor: '### 2.3 评分标准（Rubric）', title: '一条好用例的标准',
        text: '一条好用例要能明确判断过没过：有预期行为、必过项/禁止项、参考依据，并标注来源与风险等级。高风险场景尽量配失败模拟（超时、查无此单、未核验）。好用例是可回归的资产，不是随手写的一句话。',
      },
      {
        type: 'aside', anchor: '**LLM Judge 使用纪律**', title: 'Judge 使用底线',
        text: '规则能判的（是否调工具、参数、是否转人工、隐私正则）不要交给 Judge。语义判断用 Judge 时必须给参考依据、先校准、记录模型与提示词版本；高风险与分歧用例最终由人裁决。',
      },
      {
        type: 'embed', diagram: 'evalLoop', anchor: '**评测运行流程（每版）**',
        label: 'FIG.13 · 评测闭环', caption: '每版评测都沿着这个环走：冻结版本 → dev 全量评测 → 失败用例复核 → 按优先级修复 → holdout 验收 → 更新评测集与报告，再带回下一版。规则能判的交给规则，语义交给 Judge 并人工校准，高风险与争议最终由人裁决。',
      },
      {
        type: 'embed', diagram: 'launchDashboard', anchor: '| 维度 | 指标 | 示例门槛 | 说明 |',
        label: 'FIG.14 · 上线准入仪表盘', caption: '这是上线准入的示例仪表盘，不是行业标准：安全红线零容忍，任务完成率、忠实度、工具正确率、应转未转率、时延与成本都要达标。正确用法是先用 v0.1–v0.3 测出你的基线，再按业务风险偏好设定门槛；安全与护栏指标不能被其他指标抵消。',
      },
      {
        type: 'aside', anchor: '- **影子模式**：AI 不直接对客', title: '个人项目线上评估',
        text: '没有真实流量时，用「离线前后对比 + 角色扮演用户测试 + 影子模式」替代线上 A/B；报告方向、幅度与局限，不宣称线上因果。未来有真实流量，再按阶段灰度。',
      },
    ],
  },
  {
    id: '04-execution',
    srcPath: resolve(root, 'docs/04-12周执行清单与模板.md'),
    out: '04-execution.html',
    meta: {
      title: '12 周执行清单与实用模板',
      subtitle: '逐周勾选、立项一页纸与 AI PRD 大纲、三类访谈提纲、周报迭代模板、26 道面试题与第一周逐日计划',
      author: 'AI 产品经理转行实战手册', date: DATE, reading_time: '约 25 分钟',
      tags: ['执行清单', '模板', 'AI PRD', '面试题'],
      hero_image: 'assets/hero-paper.webp', theme: 'ikb', type: 'handbook', status: 'guide 04',
    },
    upgrades: [
      {
        type: 'aside', anchor: '## 三、AI PRD 大纲（客服 Agent）', title: '模板怎么用',
        text: '模板不是拿来填表交差，而是逼自己想清楚：哪一栏写不出来，往往说明问题还没定义清楚。挑一个真实场景把 PRD、访谈提纲、评测集和周报串起来用，比收藏十个模板更有价值。',
      },
      {
        type: 'embed', diagram: 'prdMap', anchor: '| 章节 | 要写清的内容 | 自检问题 |',
        label: 'FIG.15 · AI PRD 结构', caption: '把 12 章分成四组问题：为什么做（01–03）、怎么做（04–06）、怎么证明好（07–09）、怎么上线（10–12）。蓝色高亮的是「怎么证明好」：AI PRD 与普通 PRD 最大的差别，是每条需求都要写清如何验证、边界在哪、出错如何兜底。',
      },
      {
        type: 'embed', diagram: 'interviewMap', anchor: '### 4.1 买家访谈（只问真实经历，不问假想）',
        label: 'FIG.16 · 三类访谈地图', caption: '对买家还原一次真实求助，对一线客服挖高频重复、系统切换与交接信息，对主管/店主拿基线、成本、红线与知识维护机制。只问过去发生过的具体行为，不问假想偏好；约不到 3–5 位从业者时，用公开规则、平台吐槽和自己走一遍流程作替代，并标注来源。',
      },
      {
        type: 'embed', diagram: 'pitchTimeline', anchor: '| 时间 | 内容 | 要点 |',
        label: 'FIG.17 · 10 分钟讲述时间轴', caption: '10 分钟讲述按这个节奏：前 2 分半交代问题与洞察，中间 3 分钟现场演示三类场景，再用 2 分半讲评测与一次 Bad case 迭代，最后 2 分钟讲成本、上线与局限。蓝色段「评测与迭代」最能证明你的产品判断；另备 2–3 分钟短版用于投递。',
      },
      {
        type: 'embed', diagram: 'firstWeekBoard', anchor: '| 天 | 任务 | 产出 |',
        label: 'FIG.18 · 第一周行动板', caption: '第一周不求学完所有理论，而是每天留下一个小交付：JD 清单与能力差距表、API 工具调用记录、访谈邀约、选题、12 周计划、最小原型，最后公开一份周报。周末对照右下角四件最小成果自检。',
      },
    ],
  },
];

function stripH1AndAddFrontmatter(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  // drop the first level-1 heading (hero already carries the title)
  const idx = lines.findIndex((l) => /^#\s+/.test(l.trim()));
  if (idx >= 0) lines.splice(idx, 1);
  return ['---', 'type: handbook', 'status: visual guide', '---', '', ...lines].join('\n');
}

for (const doc of docs) {
  let text = readFileSync(doc.srcPath, 'utf8');
  if (doc.id !== 'index') text = stripH1AndAddFrontmatter(text);
  else text = ['---', 'type: handbook', 'status: visual index', '---', '', text.replace(/^\uFEFF/, '')].join('\n');
  const processedPath = resolve(srcDir, `${doc.id}.md`);
  writeFileSync(processedPath, text, 'utf8');
  const lines = text.split(/\r?\n/);
  const upgrades = [];
  for (const u of doc.upgrades) {
    const anchor = u.anchor;
    const hits = [];
    lines.forEach((ln, i) => { if (ln.includes(anchor)) hits.push(i + 1); });
    if (!hits.length) throw new Error(`[${doc.id}] anchor not found: ${anchor}`);
    const line = hits[0];
    let item;
    if (u.type === 'embed') {
      if (!D[u.diagram]) throw new Error(`[${doc.id}] missing diagram function: ${u.diagram}`);
      item = { type: 'embed', line, label: u.label, caption: u.caption, svg: D[u.diagram]() };
    } else if (u.type === 'aside') {
      item = { type: 'aside', line, title: u.title, text: u.text };
    } else if (u.type === 'summary-card') {
      item = { type: 'summary-card', line, label: u.label, items: u.items };
    } else {
      throw new Error(`unknown upgrade type ${u.type}`);
    }
    upgrades.push(item);
    console.log(`[${doc.id}] ${u.type.padEnd(12)} line ${String(line).padStart(3)}  hits=${hits.length}  anchor=${anchor.slice(0, 40)}`);
  }
  const anno = { meta: doc.meta, upgrades };
  writeFileSync(resolve(annoDir, `${doc.id}.annotations.json`), JSON.stringify(anno, null, 2), 'utf8');
  console.log(`  wrote annotations (${upgrades.length}) + processed md for ${doc.id}`);
}

// write manifest for the render/export steps
writeFileSync(resolve(here, 'manifest.json'), JSON.stringify(docs.map((d) => ({ id: d.id, src: resolve(srcDir, `${d.id}.md`), anno: resolve(annoDir, `${d.id}.annotations.json`), out: resolve(outDir, d.out) })), null, 2));
console.log('DONE. manifest.json written.');
