/**
 * 内容集合定义
 * ------------------------------------------------------------
 * 这里规定每篇文章头部（frontmatter）必须/可以写什么。
 * 写错了这里的字段名，构建时会直接报错提示你。
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // 从 src/content/posts/ 读取所有 .md 文件
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),

  schema: z.object({
    /** 文章标题（必填） */
    title: z.string(),
    /** 摘要，显示在列表和搜索描述里 */
    description: z.string().default(''),
    /** 发布日期，写成 2026-11-22 即可（必填） */
    pubDate: z.coerce.date(),
    /** 最后更新时间（可选） */
    updatedDate: z.coerce.date().optional(),
    /** 标签列表（可选） */
    tags: z.array(z.string()).default([]),
    /** 草稿：本地能看到，正式构建时不会发布 */
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
