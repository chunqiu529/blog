// @ts-check
import { defineConfig } from 'astro/config';

// 站点真实网址：部署在 GitHub Pages 的「项目站点」子路径下
// 根路径 https://chunqiu529.github.io/ 留给以后的其他项目
// 想改子路径名（如 /notes/），只改 base 即可，代码不用动
export default defineConfig({
  site: 'https://chunqiu529.github.io',
  base: '/blog',

  // 保留元素之间的空格，中文排版更稳（Astro 7 默认的 'jsx' 模式会吃掉空格）
  compressHTML: true,

  // 代码块高亮：浅色 / 深色主题各一套，跟随站点主题切换
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
