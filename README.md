# 个人博客

用 [Astro](https://astro.build) 搭建的静态博客：文章就是 Markdown 文件，构建成纯静态 HTML，没有后端、没有数据库。

## 快速开始

```bash
npm install     # 第一次使用前装依赖
npm run dev     # 启动本地预览：http://localhost:4321
```

改文件会自动刷新浏览器，`Ctrl + C` 停止。

```bash
npm run build    # 构建到 dist/ 目录
npm run preview  # 本地预览构建结果
```

## 先改这几处

| 想改什么 | 改哪个文件 |
| --- | --- |
| 站点名、作者、简介、社交链接 | `src/config.ts` |
| 配色（浅色 / 深色两套） | `src/styles/global.css` 顶部的 CSS 变量 |
| 首页介绍文字 | `src/pages/index.astro` 里的 `<section class="hero">` |
| 关于页内容 | `src/pages/about.astro` |
| 上线后的真实网址 | `astro.config.mjs` 里的 `site` |

## 写一篇新文章

1. 在 `src/content/posts/` 下新建一个文件，比如 `my-first-note.md`
2. 开头写这段（叫 frontmatter）：

```yaml
---
title: 文章标题
description: 一句话摘要，显示在列表里
pubDate: 2026-11-22
tags:
  - 标签一
  - 标签二
---
```

3. 下面正常写 Markdown 正文就行。

**文件名就是网址**：`my-first-note.md` → `/posts/my-first-note/`

可选的字段：

| 字段 | 说明 |
| --- | --- |
| `updatedDate` | 最后更新时间，例如 `2026-11-25`，会显示"更新于" |
| `draft` | 写 `true` 时只在本地预览可见，正式构建不会发布 |

> 写作语法忘了？直接看博客里的《Markdown 写法速查》那一篇，或者复制它当模板。

## 目录结构

```text
.
├─ src/
│  ├─ config.ts              # 站点全局配置
│  ├─ content.config.ts      # 文章字段规则（frontmatter 校验）
│  ├─ content/posts/         # ✅ 所有文章都在这里
│  ├─ components/            # 导航、卡片、标签、主题切换等组件
│  ├─ layouts/BaseLayout.astro  # 页面统一骨架
│  ├─ pages/                 # 路由：首页、文章页、标签页、关于、404
│  ├─ styles/global.css      # 全局样式与配色变量
│  └─ utils/post.ts          # 日期格式化、阅读时长等小工具
├─ public/                   # 不进构建的静态文件（图标等）
└─ astro.config.mjs
```

## 已有的功能

- ✅ 文章列表 / 详情页（根据日期自动倒序）
- ✅ 标签页：标签总览 + 单个标签下的文章
- ✅ 深色 / 浅色主题切换（记住选择，跟随系统默认）
- ✅ 代码块语法高亮（两套配色跟随主题）
- ✅ 阅读时长估算、响应式布局、404 页

## 之后可以加（需要时再说）

- 全文搜索（Pagefind，纯前端，免费）
- 评论（Giscus，基于 GitHub Discussions）
- 访问统计（Cloudflare Web Analytics）
- RSS 订阅

## 部署（第二阶段）

纯静态站点，推荐 **Cloudflare Pages**：把仓库推到 GitHub，在 Cloudflare 控制台里连上仓库，
构建命令填 `npm run build`，输出目录填 `dist`，之后每次 `git push` 都会自动更新站点，免费且带 HTTPS。
