'use strict';

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ORIGIN = (
  process.env.PUBLIC_SITE_ORIGIN ||
  process.env.SITE_BASE_URL ||
  'https://longfu88asia.com'
).replace(/\/$/, '');

const STATIC_ROUTES = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/live-casino', changefreq: 'weekly', priority: '0.9' },
  { loc: '/sports-betting', changefreq: 'weekly', priority: '0.9' },
  { loc: '/promotions', changefreq: 'weekly', priority: '0.9' },
  { loc: '/payments', changefreq: 'monthly', priority: '0.85' },
  { loc: '/licensing', changefreq: 'monthly', priority: '0.85' },
  { loc: '/about', changefreq: 'monthly', priority: '0.85' },
  { loc: '/help', changefreq: 'monthly', priority: '0.85' },
  { loc: '/responsible-gambling', changefreq: 'monthly', priority: '0.85' },
  { loc: '/terms', changefreq: 'monthly', priority: '0.6' },
  { loc: '/privacy', changefreq: 'monthly', priority: '0.6' },
  { loc: '/longfu88-malaysia', changefreq: 'monthly', priority: '0.8' },
  { loc: '/longfu88-vietnam', changefreq: 'monthly', priority: '0.8' },
  { loc: '/longfu88-indonesia', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.85' },
];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function blogLastmod(post) {
  const raw = post.cms_updated_at || post.synced_at || post.published_date;
  if (!raw) return today();
  return String(raw).slice(0, 10);
}

function urlEntry(locPath, lastmod, changefreq, priority) {
  return `  <url>
    <loc>${ORIGIN}${locPath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const blogs = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'assets/data/blogs.json'), 'utf8'),
);
const buildDate = today();

const staticXml = STATIC_ROUTES.map((r) =>
  urlEntry(r.loc, buildDate, r.changefreq, r.priority),
).join('\n');

const blogXml = blogs
  .map((b) => {
    const slug = b.slug || '';
    if (!slug) return '';
    return urlEntry(`/blog/${slug}`, blogLastmod(b), 'monthly', '0.7');
  })
  .filter(Boolean)
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticXml}
  <!-- Blog Posts -->
${blogXml}
  <!-- /Blog Posts -->
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log(`Wrote sitemap.xml with ${STATIC_ROUTES.length} static + ${blogs.length} blog URLs`);