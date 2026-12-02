import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://gear.ideaspot360.com';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');

  const items = docs
    .filter((entry) => {
      const id = entry.id.replace(/\\/g, '/');
      if (id.endsWith('/index') || id === 'index' || id.endsWith('/legal') || id === 'legal') {
        return false;
      }
      const status = String((entry.data as Record<string, unknown>).status ?? 'PUBLISHED').toUpperCase();
      return status !== 'DRAFT';
    })
    .map((entry) => {
      const cleanId = entry.id.replace(/\\/g, '/').replace(/\.mdx?$/, '');
      const url = `${SITE}/${cleanId}/`;
      const data = entry.data as Record<string, unknown>;
      const rawDate = String(data.published_at ?? data.review_date ?? '2026-11-12 09:00:00');
      const parsed = new Date(rawDate.replace(' ', 'T') + (rawDate.includes('Z') || rawDate.includes('+') ? '' : '+09:00'));
      const pubDate = Number.isNaN(parsed.getTime()) ? new Date('2026-11-12T09:00:00+09:00').toUTCString() : parsed.toUTCString();
      return {
        title: String(entry.data.title ?? cleanId),
        description: String(entry.data.description ?? ''),
        url,
        pubDate,
        sortTs: Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime(),
      };
    })
    .sort((a, b) => b.sortTs - a.sortTs);

  const itemsXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="true">${escapeXml(item.url)}</guid>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>H-GEAR STUDIO Engineering</title>
    <link>${SITE}/</link>
    <description>Official Multi-Language Technical Whitepaper &amp; Gear Engineering Knowledge Base</description>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
