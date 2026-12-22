# 竞品调研报告说明

本目录存放《国内智能客服 Agent 竞品调研报告》的 HTML 版本与其生成资源。

## 交付文件

| 文件 | 说明 |
| --- | --- |
| `国内智能客服Agent竞品调研报告.html` | 可直接用浏览器打开的精排报告；克莱因蓝瑞士风，含目录、9 个主章节、13 张表、2 张内嵌 SVG 分析图（行业时间线、三条路线竞争格局），无需服务器 |
| `assets/hero-sync.webp` | HTML 使用的本地头图，离线可用 |
| `_build/` | 生成脚本（`build-report.mjs`、`diagrams-report.mjs`、`postprocess-report.mjs`）；自动生成的中间文件不入库 |

Markdown 源稿位于 [`产品/05-国内智能客服Agent竞品调研.md`](../05-国内智能客服Agent竞品调研.md)。两份内容来自同一份源稿，HTML 仅做版式升格与插图，不改变结论与引用。

## 报告研究说明

- 研究对象：阿里店小蜜 5.0、京东言犀·京小智 5.0、网易七鱼、智齿科技、百度智能云客悦·ONE；腾讯企点作为延伸观察。
- 资料截止：2026-12-21。主要使用官方产品页/文档/公众号、央广网/赛迪网/新华财经等媒体以及网经社第三方分析。
- 证据分级：官方披露/规定、媒体报道、厂商口径、分析师判断；效果数据均标注口径限制，不用于跨厂商排名。
- 核心框架：理解与交互、知识与证据、行动与集成、人机协作与治理、洞察与运营；Agent 成熟度 L1 问答 → L2 引导 → L3 执行 → L4 协作。
- 格式范围：本报告仅提供 Markdown 与 HTML，不提供 PDF / Word。

## 重新生成

仓库已包含最终 HTML，直接打开即可阅读；仅在修改文案或图表时才需要重新生成。

依赖：Node.js 22+ 与归藏 Page（guizang-page-skill），下文用 `<guizang-page-skill>` 代表该技能所在目录。以下命令在仓库根目录执行：

```powershell
node 产品/research/_build/build-report.mjs
$skill = '<guizang-page-skill>'
node (Join-Path $skill 'scripts\render.mjs') '产品\research\_build\report.md' '产品\research\_build\report.annotations.json' '产品\research\国内智能客服Agent竞品调研报告.html' --style swiss --theme ikb
node 产品/research/_build/postprocess-report.mjs
```

修改分析图：编辑 `_build/diagrams-report.mjs`（依赖 `../visual/_build/lib.mjs` 的 SVG 小工具），再重跑以上命令。修改正文：编辑 `产品/05-国内智能客服Agent竞品调研.md`，重跑构建。自动生成的 `_build/report.md`、`_build/report.annotations.json`、`_build/manifest.json` 已在仓库根目录 `.gitignore` 中忽略。

## 已执行验收

- HTML 渲染成功：10 个 section（含开篇 meta）、9 个主章节、23 个子标题、13 张表、2 张内嵌信息图。
- 两张信息图逐张截图检查；Agent 能力矩阵单独截图检查，6 列可读（QA 截图不纳入版本库）。
- 本地资源引用全部可达，头图加载成功；无控制台错误；390px 移动端无整页横向溢出。
- 正文引用编号 [1]–[21] 全部至少被引用一次，并与参考资料一一对应。
- Markdown 源稿可直接阅读，HTML 由其生成；没有生成 PDF 或 DOCX。
- 图文版式基于归藏 Page（guizang-page-skill，AGPL-3.0），许可与署名见仓库根目录 [`THIRD_PARTY_NOTICES.md`](../../THIRD_PARTY_NOTICES.md)。
