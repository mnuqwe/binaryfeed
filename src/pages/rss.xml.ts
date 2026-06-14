import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const kits = await getCollection('kits', ({ data }) => !data.draft);
  return rss({
    title: 'Binary Feed',
    description: 'Verified AI builds. Code, prompts, and workflows reproduced before published.',
    site: context.site!,
    items: kits
      .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf())
      .map((kit) => ({
        title: `[Build #${kit.data.number}] ${kit.data.title}`,
        description: kit.data.excerpt,
        pubDate: kit.data.publishedAt,
        link: `/builds/${kit.data.number}`,
      })),
    customData: '<language>en-us</language>',
  });
}
