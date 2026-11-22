---
title: 用 Astro 搭一个静态博客
description: 记录这个站点是怎么从零搭起来的，方便以后重建或改结构。
pubDate: 2026-11-18
tags:
  - Astro
  - 建站
---

记录一下搭建过程，以后想改结构或者重装电脑时有个参照。

## 整体思路

```text
Markdown 文件  →  Astro 构建  →  静态 HTML  →  托管在 CDN
```

没有数据库，没有后端服务，所有页面在构建时就生成好了。

## 目录结构

| 路径 | 作用 |
| --- | --- |
| `src/config.ts` | 站点名、作者、简介 |
| `src/content/posts/` | 所有文章（一篇一个 `.md`） |
| `src/pages/` | 页面路由 |
| `src/components/` | 可复用的界面小组件 |
| `src/styles/global.css` | 全局样式和配色变量 |
| `public/` | 静态文件，如图标 |

## 新建一篇文章

在 `src/content/posts/` 下新建 `随便的英文名.md`，开头写：

```yaml
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-11-18
tags:
  - 标签一
  - 标签二
---
```

文件名会变成网址：`hello-world.md` → `/posts/hello-world/`。

## 常用命令

```bash
npm run dev      # 本地预览，改代码自动刷新
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 踩过的坑

1. 文件名尽量用英文和短横线，避免空格和特殊字符
2. `tags` 是数组，必须用 `- ` 列表写法
3. 日期格式写 `2026-11-18`，别加引号也别用斜杠
