'use strict';

const fs = require('fs');
const path = require('path');
const { injectInternalLinks } = require('./lib/inject-internal-links.js');

const ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'blog');
const BLOGS_JSON_PATH = path.join(ROOT, 'assets/data/blogs.json');

const PROSE_BLOCK_RE =
  /(<div class="article-prose(?: [^"]*)?">\s*)([\s\S]*?)(\s*<\/div>(?:\s*<section class="blog-platform-hubs"[\s\S]*?<\/section>)?\s*<section class="section section--tight blog-inline-cta")/;

const { STATIC_HUB_LINKS } = require('./lib/hub-link-map.js');
const STRIP_HUBS = STATIC_HUB_LINKS.map((h) => h.href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const STRIP_INTERNAL_LINKS_RE = new RegExp(
  `<a href="(\\/blog\\/[^"]+|${STRIP_HUBS})"[^>]*>([^<]+)<\\/a>`,
  'g',
);

function getArticlePaths() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true });
  const paths = [];
  for (const e of entries) {
    if (e.isFile() && e.name.endsWith('.html') && e.name !== 'index.html') {
      paths.push(path.join(BLOG_DIR, e.name));
    }
    if (e.isDirectory()) {
      const indexPath = path.join(BLOG_DIR, e.name, 'index.html');
      if (fs.existsSync(indexPath)) {
        paths.push(indexPath);
      }
    }
  }
  return paths;
}

function slugFromPath(filePath) {
  if (path.extname(filePath) === '.html' && path.basename(path.dirname(filePath)) === 'blog') {
    return path.basename(filePath, '.html');
  }
  return path.basename(path.dirname(filePath));
}

function loadBlogs() {
  const raw = fs.readFileSync(BLOGS_JSON_PATH, 'utf8');
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : [];
}

function backfillFile(filePath, blogs, force) {
  let content = fs.readFileSync(filePath, 'utf8');
  const slug = slugFromPath(filePath);

  const match = content.match(PROSE_BLOCK_RE);
  if (!match) {
    return { status: 'skip', reason: 'could not find article-prose block' };
  }

  const originalInnerHtml = match[2];
  let innerHtml = originalInnerHtml;
  if (force) {
    innerHtml = innerHtml.replace(STRIP_INTERNAL_LINKS_RE, '$2');
  }

  const blogEntry = blogs.find((b) => b.slug === slug);
  const relatedSlugs = new Set(blogEntry?.related_posts || []);
  const injected = injectInternalLinks(innerHtml, blogs, slug, { relatedSlugs });

  if (injected === originalInnerHtml) {
    return { status: 'skip', reason: 'no links added' };
  }

  const newContent = content.replace(PROSE_BLOCK_RE, match[1] + injected + match[3]);

  fs.writeFileSync(filePath, newContent, 'utf8');
  return { status: 'updated' };
}

function run() {
  const force = process.argv.includes('--force');
  const blogs = loadBlogs();
  const paths = getArticlePaths();

  console.log(`Found ${paths.length} article(s), ${blogs.length} posts in blogs.json.${force ? ' (--force: re-injecting all)' : ''}`);

  let updated = 0;
  let skipped = 0;

  for (const p of paths) {
    const r = backfillFile(p, blogs, force);
    if (r.status === 'updated') {
      updated++;
      console.log(`  Updated: ${path.relative(ROOT, p)}`);
    } else {
      skipped++;
    }
  }

  console.log(`\nDone. Updated: ${updated}, Skipped: ${skipped}`);
}

run();
