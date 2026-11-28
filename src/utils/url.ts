/**
 * 站内链接工具
 * ------------------------------------------------------------
 * 本站部署在子路径下（默认 https://chunqiu529.github.io/blog/），
 * 所有站内链接都必须带上这个前缀，否则会 404。
 * 前缀由 astro.config.mjs 里的 base 决定，改那里就行。
 */

/** 去掉结尾斜杠的基础路径：base 为 '/' 时是 ''，为 '/blog' 时是 '/blog' */
export const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** 给站内路径加上 base 前缀：withBase('/tags') → '/blog/tags' */
export function withBase(path: string): string {
  if (!path.startsWith('/')) {
    throw new Error(`站内路径必须以 / 开头，收到的是：${path}`);
  }
  return path === '/' ? `${basePath}/` : `${basePath}${path}`;
}

/** 判断当前地址是否属于某个菜单项（用于导航高亮） */
export function isActivePath(currentPathname: string, href: string): boolean {
  const current = currentPathname.replace(/\/+$/, '');
  const target = withBase(href).replace(/\/+$/, '');

  if (href === '/') {
    return current === target;
  }
  return current === target || current.startsWith(`${target}/`);
}
