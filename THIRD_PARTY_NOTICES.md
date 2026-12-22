# Third-Party Notices

This repository contains original learning notes, research, and diagrams, plus generated HTML pages and exported PDF/PNG files rendered with third-party open-source tooling.

## 归藏 Page（guizang-page-skill）

- **Used for**: rendering the HTML pages under `产品/visual/`, `产品/research/`, and `产品/requirements/`, and the SVG/CSS design system they inline. The generated HTML pages embed styles from the skill's `gz-swiss.css` / `style-swiss.css` and related assets.
- **License**: GNU Affero General Public License v3.0 (AGPL-3.0).
- **License copy**: [`licenses/guizang-page-skill-AGPL-3.0.txt`](licenses/guizang-page-skill-AGPL-3.0.txt).
- **Header images**: the files below are copied from the skill's example gallery (`examples/page-swiss/img/`) and are redistributed under the same project terms:
  - `产品/visual/assets/hero-sync.webp`
  - `产品/visual/assets/hero-paper.webp`
  - `产品/visual/assets/hero-leaves.webp`
  - `产品/research/assets/hero-sync.webp`
  - `产品/requirements/assets/hero-paper.webp`

The generated HTML pages, PDFs and PNG previews that incorporate this design system are distributed under AGPL-3.0 to the extent required by that license. The generator scripts in `产品/visual/_build/`, `产品/research/_build/`, and `产品/requirements/_build/` are included to make the corresponding source available; they require the skill to be installed separately and do not bundle it.

## Fonts

The generated HTML pages no longer load remote web fonts; they use the system font stack (Inter / Noto Sans SC when installed, falling back to Microsoft YaHei, Segoe UI, and other system fonts).

## Research sources

All research facts and third-party product names, trademarks, and quoted figures in `产品/05-国内智能客服Agent竞品调研.md` and `产品/research/国内智能客服Agent竞品调研报告.html` belong to their respective owners. The report lists 21 public sources with links and access date 2026-12-21. Vendor-published metrics are clearly marked as vendor claims and were not independently audited. The research is for learning and portfolio demonstration only and is not procurement or investment advice.

## Original content

Unless otherwise stated, the original Markdown notes, diagrams, and written analysis in `产品/`, `产品/visual/_build/*.mjs` (original diagram code), `产品/research/_build/diagrams-report.mjs`, and `产品/requirements/_build/diagrams.mjs` are the work of the repository owner. No license is asserted over third-party trademarks, product screenshots, or quoted material.
