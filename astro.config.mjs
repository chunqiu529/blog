// @ts-check
import { defineConfig } from 'astro/config';

// 站点真实网址（GitHub Pages 个人站点，仓库名必须是 <用户名>.github.io）
// 以后绑定自己的域名时，改这一行即可
export default defineConfig({
  site: 'https://chunqiu529.github.io',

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
