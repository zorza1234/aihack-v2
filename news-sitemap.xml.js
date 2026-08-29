import { getCollection } from 'astro:content';

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const recent = posts.filter((p) => Date.now() - p.data.pubDate.valueOf() < TWO_DAYS_MS);

  const urls = recent
    .map((post) => {
      const loc = new URL(`/guides/${post.id}/`, context.site).toString();
      return `  <url>
    <loc>${loc}</loc>
    <news:news>
      <news:publication>
        <news:name>AIHack.in</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${post.data.pubDate.toISOString()}</news:publication_date>
      <news:title>${escapeXml(post.data.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
}

function escapeXml(str) {
  return str.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}
