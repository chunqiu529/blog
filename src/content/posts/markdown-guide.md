---
title: Markdown 写法速查
description: 写文章时会用到的全部语法，忘了就翻这一篇。
pubDate: 2026-11-20
tags:
  - Markdown
  - 写作
---

写新文章时，把这一篇复制一份改个名字就是模板。

## 标题

```markdown
## 这是二级标题
### 这是三级标题
```

一篇文章里只用一个 `#`（就是 frontmatter 下面的 title），正文从 `##` 开始。

## 强调

```markdown
**加粗**  *斜体*  ~~删除线~~  `行内代码`
```

效果：**加粗**、*斜体*、~~删除线~~、`行内代码`。

## 列表

```markdown
- 无序项
- 无序项
  - 缩进两格就是子项

1. 有序项
2. 有序项
```

## 链接和图片

```markdown
[链接文字](https://example.com)
![图片说明](./图片.png)
```

图片建议放在 `src/assets/` 或 `public/` 下，Markdown 里用相对路径引用。

## 引用

```markdown
> 一段引用文字
```

> 一段引用文字

## 代码块

三个反引号开头，后面写上语言，会自动高亮：

````markdown
```js
const name = 'blog';
console.log(`hello, ${name}`);
```
````

```js
const name = 'blog';
console.log(`hello, ${name}`);
```

## 表格

```markdown
| 项目 | 说明 |
| --- | --- |
| 标题 | title 字段 |
| 标签 | tags 字段 |
```

| 项目 | 说明 |
| --- | --- |
| 标题 | title 字段 |
| 标签 | tags 字段 |

## 分隔线

```markdown
---
```

---

正文内容写在这里。
