// Validates the built sitemap against the parts of the sitemap protocol that actually
// decide whether Google can read the file. It runs as the last step of `npm run ci`, so a
// regression fails the build instead of shipping silently — which is what happened when
// 821a560 put <lastmod> after <priority> and every url in the file became schema-invalid.
//
// No XSD library: the tUrl sequence is loc, lastmod, changefreq, priority, so the order is
// checkable with a tag scan. Anything the protocol makes optional may be omitted, but what is
// present must be in that order.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://predictiontools.directory';
const SITEMAP = join(process.cwd(), 'build', 'sitemap.xml');
const SITEMAP_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const SEQUENCE = ['loc', 'lastmod', 'changefreq', 'priority'];
const CHANGEFREQ = new Set(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']);

// Editorial pages are hand-maintained lists in the route, not derived from tools.json, so they
// are the URLs that can silently fall out of the sitemap. Everything else is generated.
const MUST_INCLUDE = [
  '/best/prediction-market-platforms',
  '/best/custom-index-creation-tools',
  '/learn/prediction-markets',
  '/compare/predictengine-alternatives',
  '/compare/predictefy-alternatives',
  '/best/polymarket-tools',
  '/best/kalshi-tools',
  '/best/manifold-tools',
  '/best/polymarket-copy-trading-bots',
  '/best/prediction-market-arbitrage-tools',
  '/best/whale-insider-trackers',
  '/best/polymarket-api-data-tools'
];

const errors = [];
const fail = (msg) => errors.push(msg);

let xml;
try {
  xml = readFileSync(SITEMAP, 'utf8');
} catch {
  console.error(`✗ sitemap: ${SITEMAP} is missing — run \`npm run build\` first`);
  process.exit(1);
}

if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
  fail('missing XML declaration on line 1');
}
if (!xml.includes(`<urlset xmlns="${SITEMAP_NS}">`)) {
  fail(`<urlset> does not declare the ${SITEMAP_NS} namespace`);
}
if (!xml.trimEnd().endsWith('</urlset>')) {
  fail('file does not end with </urlset>');
}
if (/<loc>[^<]*&(?!amp;|lt;|gt;|quot;|apos;)/.test(xml)) {
  fail('<loc> contains an unescaped ampersand');
}

const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1].trim());
if (blocks.length === 0) fail('no <url> entries found');

const seen = new Map();
const today = new Date().toISOString().slice(0, 10);

blocks.forEach((block, i) => {
  const where = `entry ${i + 1}`;
  const tags = [...block.matchAll(/<([a-z_]+)>/g)].map((m) => m[1]);
  const order = tags.join(',');

  // 1. Element order and repetition: a subsequence of the declared sequence, loc mandatory.
  let cursor = 0;
  for (const tag of tags) {
    const at = SEQUENCE.indexOf(tag);
    if (at === -1) {
      fail(`${where}: unknown element <${tag}>`);
      continue;
    }
    if (at < cursor) {
      fail(`${where}: <${tag}> is out of order (order: ${order}; must follow loc, lastmod, changefreq, priority)`);
    }
    cursor = at;
  }
  if (tags[0] !== 'loc' || tags.filter((t) => t === 'loc').length !== 1) {
    fail(`${where}: exactly one <loc> must come first (got ${order})`);
  }

  const value = (tag) => {
    const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
    return m ? m[1].trim() : null;
  };

  // 2. The URL itself must be sitemap-legal and on the canonical origin.
  const loc = value('loc') ?? '';
  if (!loc.startsWith(`${SITE}/`)) fail(`${where}: <loc> is not on ${SITE} (${loc})`);
  if (/^https?:\/\/[^/]*$/.test(loc)) fail(`${where}: <loc> must not be the bare origin (${loc})`);
  if (loc.includes('?') || loc.includes('#')) fail(`${where}: <loc> carries a query or fragment (${loc})`);
  if (loc.length > 2048) fail(`${where}: <loc> exceeds 2048 characters`);

  const prev = seen.get(loc);
  if (prev) fail(`${where}: duplicate <loc> ${loc} (also entry ${prev})`);
  else seen.set(loc, i + 1);

  // 3. lastmod must be a real W3C date and not in the future — a future lastmod is ignored.
  const lastmod = value('lastmod');
  if (lastmod !== null) {
    if (!/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/.test(lastmod)) {
      fail(`${where}: <lastmod> is not a W3C datetime (${lastmod})`);
    } else if (Number.isNaN(Date.parse(lastmod))) {
      fail(`${where}: <lastmod> is not a real date (${lastmod})`);
    } else if (lastmod.slice(0, 10) > today) {
      fail(`${where}: <lastmod> is in the future (${lastmod} > ${today})`);
    }
  }

  // 4. Enum and range checks.
  const changefreq = value('changefreq');
  if (changefreq !== null && !CHANGEFREQ.has(changefreq)) {
    fail(`${where}: <changefreq> "${changefreq}" is not one of ${[...CHANGEFREQ].join(', ')}`);
  }
  const priority = value('priority');
  if (priority !== null) {
    const n = Number(priority);
    if (!/^\d\.\d$/.test(priority) || Number.isNaN(n) || n < 0 || n > 1) {
      fail(`${where}: <priority> "${priority}" must be a decimal between 0.0 and 1.0`);
    }
  }
});

for (const page of MUST_INCLUDE) {
  if (!seen.has(`${SITE}${page}`)) fail(`required URL missing from sitemap: ${SITE}${page}`);
}

if (errors.length > 0) {
  console.error(`✗ sitemap: ${errors.length} problem(s) in ${blocks.length} entries`);
  for (const e of errors.slice(0, 25)) console.error(`  - ${e}`);
  if (errors.length > 25) console.error(`  ... ${errors.length - 25} more`);
  process.exit(1);
}

console.log(`✓ sitemap: ${blocks.length} URLs, schema-legal element order, no duplicate locs`);
