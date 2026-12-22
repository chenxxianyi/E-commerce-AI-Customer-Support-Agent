# 虚拟需求规格 · 图文版

本目录是 [产品/06-虚拟电商客服Agent需求规格说明书.md](../06-虚拟电商客服Agent需求规格说明书.md) 的图文排版版本，直接双击 `index.html` 即可在浏览器阅读，也支持在 DSH 的右侧 Document Preview 中打开（`Ctrl+P` 打开工作区文件树，点击 `产品/requirements/index.html`）。

## 交付形式

- `index.html`：克莱因蓝瑞士风单文件网页，保留原始需求全文（含 25 张表、附录与示例），新增 **7 张原创 SVG 信息图** 与图注。
- 来源 Markdown：`产品/06-虚拟电商客服Agent需求规格说明书.md`（唯一内容来源；HTML 由它生成，未改写业务规则与数字）。
- `assets/hero-paper.webp`：本地头图，离线可用。
- `_build/`：生成脚本与图表源码（`build.mjs`、`diagrams.mjs`、`postprocess.mjs`）。`_build/generated/` 与 `_build/qa/` 是临时构建产物与验收截图，已在 `.gitignore` 中忽略。

## 七张信息图

| 图 | 位置 | 作用 |
| --- | --- | --- |
| FIG.01 需求全景 | 开篇（第 1 节之前） | 谁的问题、首期只做三类、明确不做、成功公式 |
| FIG.02 三条任务旅程 | 5.1 之前 | 政策咨询、物流查询、退换货资格的步骤与兜底 |
| FIG.03 功能需求地图 | 6.1 之前 | 26 条 FR 落成 6 个能力域，24 条 P0 一目了然 |
| FIG.04 知识治理与规则优先级 | 第 7 节 | SKU > 品类 > 店铺 > 平台；来源、负责人、版本与生效日期 |
| FIG.05 工具与权限边界 | 第 8 节 | 核验后只读；唯一写操作是创建工单；禁止注册退款/改价等 |
| FIG.06 验收标准 | 第 10 节 | 120 条评测集分层 + 虚拟验收门槛仪表盘 |
| FIG.07 交付路线 | 第 12 节 | v0.1 → v0.5 各版目标、交付物与过关条件 |

## 重新生成

保持 `产品/06-虚拟电商客服Agent需求规格说明书.md` 为源稿；修改文案后，在仓库根目录执行：

```powershell
node 产品/requirements/_build/build.mjs
$skill = '<guizang-page-skill 所在目录>'
node (Join-Path $skill 'scripts\render.mjs') '产品\requirements\_build\generated\report.md' '产品\requirements\_build\generated\annotations.json' '产品\requirements\index.html' --style swiss --theme ikb
node 产品/requirements/_build/postprocess.mjs
```

修改图表：编辑 `_build/diagrams.mjs`（复用 `../visual/_build/lib.mjs` 的 SVG 小工具），再重复以上命令。`postprocess.mjs` 会移除远程字体链接并把信息图/宽表放宽；本版本未生成 PDF，按需可另行导出。

## 验收记录

- 渲染为 18 个 section（正文 17 个主章节 + 开篇说明），25 张表，7 张内嵌信息图，全部保留原文。
- 7 张图逐张截图检查，无文字溢出、重叠或断行问题。
- 头图本地加载成功，无控制台错误；本地引用检查通过；390px 移动端无整页横向溢出。
- 图示编号与正文顺序一致：FIG.01 → FIG.07。
