# 图文手册维护说明

入口文件是 `index.html`。直接用浏览器打开即可，不需要本地服务器；所有信息图都是内联 SVG，头图在 `assets/`，不依赖外部图片。

## 目录结构（相对本目录）

| 路径 | 内容 |
| --- | --- |
| `index.html` | 图文手册首页：全景图、四篇导航、阅读顺序、五件事速查卡 |
| `01-roadmap.html` ~ `04-execution.html` | 四篇完整图文版，原文全量保留，新增信息图与提示卡 |
| `exports/*.pdf` | 五份 PDF（首页 + 四篇），A4 打印版式 |
| `exports/index-long.png` | 首页长图（2880 × 10600） |
| `exports/diagrams/*.png` | 19 张独立信息图 PNG（含标注、图注与中文说明） |
| `assets/` | 本地头图（来自 guizang-page-skill 示例图库），离线可用 |
| `_build/` | 生成脚本与信息图源码（`build.mjs`、`diagrams-*.mjs`、`lib.mjs` 等）；自动生成的中间文件不入库 |

## 设计说明

- 风格：瑞士国际主义 × 克莱因蓝（IKB），正文、表格与图注沿用归藏 Page 的版式系统；页面右下角可切换柠檬黄、柠檬绿、安全橙色主题。
- 图表：19 张手绘 SVG 信息图全部用页面主题 CSS 变量着色，切换主题时图也会跟随变色；示意性图表（场景矩阵、评测集配比、上线门槛等）均已标注「示意 / 建议 / 示例」。
- 可读性：嵌入图加宽到 800px 媒体栏，表格加宽到 980px；手机端整页无横向溢出，信息图在卡片内部横向滚动。
- 离线：去除了在线字体链接，使用系统字体回退（Microsoft YaHei / Segoe UI 等）；联网时如需设计字体可自行恢复原字体链接。
- 原文互链：源文档中的 `.md` 互链在图文版里自动指向对应 HTML 页面。
- 头图：来自 guizang-page-skill 示例图库，许可与署名见仓库根目录 [`THIRD_PARTY_NOTICES.md`](../../THIRD_PARTY_NOTICES.md)。

## 重新生成

仓库已包含最终 HTML、PDF、长图与独立 PNG，直接打开即可阅读；仅在修改文案或图表时才需要重新生成。

依赖：Node.js 22+；排版使用归藏 Page（guizang-page-skill），下文用 `<guizang-page-skill>` 代表该技能所在目录。以下命令在仓库根目录执行：

```powershell
node 产品/visual/_build/build.mjs
$skill = '<guizang-page-skill>'
$manifest = Get-Content '产品\visual\_build\manifest.json' -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($item in $manifest) {
  node (Join-Path $skill 'scripts\render.mjs') $item.src $item.anno $item.out --style swiss --theme ikb
}
node 产品/visual/_build/postprocess.mjs
```

导出 PDF / 长图（仅在需要重新导出时执行；需系统 Chrome 与 puppeteer-core，且能在 Node 环境中解析到 puppeteer-core）：

```powershell
node "$skill\scripts\export.mjs" 产品\visual\index.html --pdf 产品\visual\exports\index.pdf --png 产品\visual\exports\index-long.png --width 1440 --color ikb
# 四篇文档：分别将 产品\visual\01-roadmap.html ~ 产品\visual\04-execution.html 导出到 产品\visual\exports\ 下的同名 PDF
```

修改信息图：编辑 `_build/diagrams-*.mjs`（每张图一个导出函数，使用 `_build/lib.mjs` 的 SVG 小工具），再执行上面的构建流程。修改原文：改 `产品/` 根目录下对应的 Markdown（01–04）后重新构建。新增页面或图表时，在 `_build/build.mjs` 的 `docs` 配置里添加锚点与图注。自动生成的 `_build/src/`、`_build/annotations/`、`_build/manifest.json` 已在仓库根目录 `.gitignore` 中忽略。

## 已执行的验收

- 19 张信息图逐张截图目检，修复了时间线/多张卡片窄栏中的叠字、孤字换行与断行问题。
- 5 个页面无控制台错误，头图本地加载成功，19 张图无横向溢出。
- 390px 移动端检查：5 个页面文档宽度均等于视口宽度，无整页横向溢出。
- 本地链接检查：首页 10 个引用、四篇 8 个引用全部可达，`broken refs: 0`。
- PDF：首页 5 页、01 为 18 页、02 为 24 页、03 为 19 页、04 为 21 页；每页均有可提取文字，无空白页。
- 上述 QA 截图与中间报告只用于本地验收，不纳入版本库。
