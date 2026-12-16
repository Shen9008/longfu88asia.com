'use strict';

const { staticPhraseEntries } = require('./hub-link-map.js');

const EXCLUDED_PHRASES = new Set([
  'mansion88',
  'casino',
  'slots',
  'online casino',
]);

/**
 * Injects internal links into article body HTML (static hubs + other blog posts).
 */
function injectInternalLinks(html, blogs, currentSlug, opts = {}) {
  const maxBlogLinks = opts.maxBlogLinks ?? 8;
  const maxStaticLinks = opts.maxStaticLinks ?? 6;
  const maxPerSlug = opts.maxPerSlug ?? 1;
  const maxPerHref = opts.maxPerHref ?? 1;
  const relatedSlugs = opts.relatedSlugs instanceof Set
    ? opts.relatedSlugs
    : new Set(opts.relatedSlugs || []);
  const excluded = new Set([
    ...EXCLUDED_PHRASES,
    ...(opts.excludePhrases || []).map((p) => p.toLowerCase()),
  ]);

  if (!html || typeof html !== 'string') return html;
  if (!blogs?.length) blogs = [];

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeAttr(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;');
  }

  function isInsideAnchor(textBeforeMatch) {
    const lastOpen = textBeforeMatch.lastIndexOf('<a ');
    const lastOpenAlt = textBeforeMatch.lastIndexOf('<a>');
    const lastClose = textBeforeMatch.lastIndexOf('</a>');
    const openIndex = Math.max(lastOpen, lastOpenAlt);
    if (openIndex === -1) return false;
    return lastClose === -1 || openIndex > lastClose;
  }

  function isInsideHeading(textBeforeMatch) {
    const tags = ['<h1', '<h2', '<h3', '<h4', '<h5', '<h6'];
    const closeTags = ['</h1>', '</h2>', '</h3>', '</h4>', '</h5>', '</h6>'];
    const lastOpen = Math.max(...tags.map((t) => textBeforeMatch.lastIndexOf(t)));
    const lastClose = Math.max(...closeTags.map((t) => textBeforeMatch.lastIndexOf(t)));
    if (lastOpen === -1) return false;
    return lastClose === -1 || lastOpen > lastClose;
  }

  const linkCount = { blog: 0, static: 0, bySlug: {}, byHref: {} };

  const existingBlogRe = /href="\/blog\/([^/."]+)(?:\.html)?"/g;
  let m;
  while ((m = existingBlogRe.exec(html)) !== null) {
    linkCount.bySlug[m[1]] = maxPerSlug;
  }
  const existingHrefRe = /href="(\/[^"]+)"/g;
  while ((m = existingHrefRe.exec(html)) !== null) {
    if (!m[1].startsWith('/blog/')) {
      linkCount.byHref[m[1]] = maxPerHref;
    }
  }

  function applyLinks(result, entries, budgetKey, buildAnchor) {
    for (const entry of entries) {
      if (linkCount[budgetKey] >= (budgetKey === 'blog' ? maxBlogLinks : maxStaticLinks)) break;
      const { phrase } = entry;
      if (excluded.has(phrase.toLowerCase())) continue;
      if (entry.slug && (linkCount.bySlug[entry.slug] || 0) >= maxPerSlug) continue;
      if (entry.href && (linkCount.byHref[entry.href] || 0) >= maxPerHref) continue;

      const re = new RegExp(escapeRegex(phrase), 'gi');
      let found = false;
      result = result.replace(re, (match, offset, fullString) => {
        if (found) return match;
        const before = fullString.substring(0, offset);
        if (isInsideAnchor(before)) return match;
        if (isInsideHeading(before)) return match;
        if (linkCount[budgetKey] >= (budgetKey === 'blog' ? maxBlogLinks : maxStaticLinks)) return match;

        found = true;
        linkCount[budgetKey]++;
        if (entry.slug) linkCount.bySlug[entry.slug] = maxPerSlug;
        if (entry.href) linkCount.byHref[entry.href] = maxPerHref;

        return buildAnchor(entry, match);
      });
    }
    return result;
  }

  let result = html;

  const staticEntries = staticPhraseEntries();
  result = applyLinks(result, staticEntries, 'static', (entry, match) =>
    `<a href="${entry.href}" title="${escapeAttr(entry.title)}">${match}</a>`,
  );

  const phraseEntries = [];
  for (const b of blogs) {
    if (b.slug === currentSlug) continue;
    if (b.focus_keyword && b.focus_keyword.trim().length >= 3) {
      const phrase = b.focus_keyword.trim();
      if (phrase.split(/\s+/).length < 2) continue;
      if (excluded.has(phrase.toLowerCase())) continue;
      phraseEntries.push({ phrase, slug: b.slug });
    }
    if (b.title) {
      const shortTitle = b.title.split(/\s+/).slice(0, 5).join(' ').trim();
      if (shortTitle.length >= 5 && shortTitle !== (b.focus_keyword || '').trim()) {
        if (shortTitle.split(/\s+/).length < 2) continue;
        if (excluded.has(shortTitle.toLowerCase())) continue;
        phraseEntries.push({ phrase: shortTitle, slug: b.slug });
      }
    }
    if (Array.isArray(b.keywords)) {
      for (const kw of b.keywords) {
        const phrase = String(kw).trim();
        if (phrase.split(/\s+/).length < 2) continue;
        if (excluded.has(phrase.toLowerCase())) continue;
        phraseEntries.push({ phrase, slug: b.slug });
      }
    }
  }

  const seen = new Set();
  const sortedBlog = phraseEntries
    .filter((e) => {
      const key = e.phrase.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      const aRelated = relatedSlugs.has(a.slug) ? 1 : 0;
      const bRelated = relatedSlugs.has(b.slug) ? 1 : 0;
      if (bRelated !== aRelated) return bRelated - aRelated;
      return b.phrase.length - a.phrase.length;
    });

  result = applyLinks(result, sortedBlog, 'blog', (entry, match) =>
    `<a href="/blog/${entry.slug}" title="${escapeAttr(entry.phrase)}">${match}</a>`,
  );

  return result;
}

module.exports = { injectInternalLinks };