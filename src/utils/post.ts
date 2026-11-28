/**
 * 文章相关的工具函数
 */

import { withBase } from './url';

/** 把日期格式化成 2026 年 11 月 22 日 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/** 生成 ISO 日期字符串，用于 <time datetime="..."> */
export function isoDate(date: Date): string {
  return date.toISOString();
}

/**
 * 粗略估算阅读时长（分钟）
 * 中文按 400 字/分钟，英文按 200 词/分钟，去掉代码块。
 */
export function getReadingTime(body?: string): number {
  if (!body) return 1;
  const text = body.replace(/```[\s\S]*?```/g, ' ');
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) ?? []).length;
  const words = (text.match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(chineseChars / 400 + words / 200));
}

/** 标签对应的链接地址（中文标签也能正确编码） */
export function tagUrl(tag: string): string {
  return withBase(`/tags/${encodeURIComponent(tag)}/`);
}
