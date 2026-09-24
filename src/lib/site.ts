export const site = {
  name: '天羽的杂货商店',
  author: '天羽',
  description: '收集技术、生活与一切值得记下的小发现。',
  intro: '把零散的想法认真收好，慢慢写成自己的地图。',
};

export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${base}${suffix}`;
}

export function postUrl(id: string) {
  return url(`/posts/${id}/`);
}
