# V12 最小量级上线准备记录

## 本次版本

新建部署准备目录：`website-code/v12-deploy-ready/`

本次基于当前最新网站版本 `v11-interaction-motion-polish` 准备上线文件。旧版本文件夹全部保留，没有覆盖旧代码。

## 修改范围

- 只修改了 `website-code/v12-deploy-ready/` 内的文件。
- 没有修改根目录文件。
- 没有修改 `assets/` 原始素材。
- 没有修改 `content/`、`notes/`、`figma-reference/`、`inspiration/`。
- 没有修改网站视觉设计。
- 没有修改页面文案。
- 没有修改 Hero / About / Project / Strength / Contact / Navbar 的内容结构。
- 没有修改 Project 默认态、hover 态或详情弹窗交互。
- 没有引入 React / Vue / Next.js / Tailwind / Bootstrap。
- 没有添加后端、数据库、登录、统计或复杂 SEO。

## 为什么创建 v12

`v11-interaction-motion-polish` 中的资源路径为 `../../assets/...`，适合当前本地版本目录结构。

如果直接将 v11 文件夹单独部署，线上环境中图片、项目封面、项目详情图和 PDF 容易找不到。

因此本次创建 `v12-deploy-ready` 作为干净上线目录：

- 将 `index.html`、`style.css`、`main.js` 从 v11 复制到 v12。
- 将 `assets/` 复制到 v12 目录内。
- 将 v12 内资源路径从 `../../assets/...` 调整为 `./assets/...`。

这只影响部署路径，不影响页面视觉和交互。

## 上线前检查

已检查：

- `index.html` 存在。
- `style.css` 存在。
- `main.js` 存在。
- `main.js` 语法检查通过。
- `style.css` 结构检查通过。
- 6 张项目封面图存在。
- 42 张项目详情长图存在。
- `icon-chevron-right.png` 存在。
- `黄逸飞-作品集-2026.pdf` 已复制到部署目录。
- 解码 HTML 中 `&amp;` 后，58 个本地资源引用均能找到对应文件。

## 部署目标

优先平台：Vercel

目标项目名：

`samson-portfolio`

备选项目名：

- `samson-portfolio-2026`
- `samson-design-portfolio`
- `samson-huang-portfolio`

## 预览方式

本地可直接打开：

`website-code/v12-deploy-ready/index.html`
