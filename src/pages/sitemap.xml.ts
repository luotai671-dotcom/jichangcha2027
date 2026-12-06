import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import services from '../data/services.json';
import clients from '../data/clients.json';

export const GET: APIRoute = async () => {
  const rankings = await getCollection('rankings');
  const guides = await getCollection('guides');
  const solutions = await getCollection('solutions');
  const bestPages = await getCollection('best');
  const wikiPages = await getCollection('wiki');
  const helpPages = await getCollection('help');
  const aboutPages = await getCollection('about');

  const urlSet = new Set<string>([
    '/',
    '/reviews/',
    '/rankings/',
    '/guides/',
    '/solutions/',
    '/tools/',
    '/tools/budget-matcher/',
    '/tools/brand-compare/',
    '/tools/client-compatibility/',
    '/nodes-lab/',
    '/search/',
    '/sitemap/',
    ...services.map((s) => `/reviews/${s.slug}/`),
    ...rankings.map((r) => `/rankings/${r.id}/`),
    ...clients.map((c) => `/guides/${c.slug}/`),
    ...guides.map((g) => `/guides/${g.id}/`),
    ...solutions.map((s) => `/solutions/${s.id}/`),
    ...bestPages.map((b) => `/best/${b.id}/`),
    ...wikiPages.map((w) => `/wiki/${w.id}/`),
    ...helpPages.map((h) => `/help/${h.id}/`),
    ...aboutPages.map((a) => `/about/${a.id}/`),
  ]);

  const today = new Date().toISOString().slice(0, 10);
  const urls = Array.from(urlSet).sort();

  const items = urls
    .map((path) => {
      const loc = `${SITE.url}${path}`;
      const priority = path === '/' ? '1.0' : path.split('/').filter(Boolean).length === 1 ? '0.9' : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
