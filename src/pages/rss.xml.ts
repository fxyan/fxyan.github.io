import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { postUrl, site, url } from '../lib/site';

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: new URL(url('/'), context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post.id),
    })),
  });
};
