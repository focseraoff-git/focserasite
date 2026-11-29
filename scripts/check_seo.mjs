import assert from 'node:assert/strict';
import fs from 'node:fs';
import { publicPages, siteOrigin, playStoreUrl } from '../src/seo/publicPages.mjs';
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const escape = text => text.replaceAll('&', '&amp;');
let linkCount = 0;
for (const [path, [title]] of Object.entries(publicPages)) {
  const html = fs.readFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, 'utf8');
  assert(html.includes(`<title>${escape(title)}</title>`), `${path}: title`);
  assert(html.includes(`rel="canonical" href="${siteOrigin}${path}"`), `${path}: canonical`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: one H1`);
  assert(html.includes('info.focsera@gmail.com'), `${path}: approved support email`);
  assert(!html.includes('919515802954'), `${path}: obsolete WhatsApp number`);
  assert(html.includes(playStoreUrl), `${path}: Play Store link`);
  assert(!html.includes('https://focsera.com'), `${path}: obsolete domain`);
  assert(!html.includes('focsera-seo-ld-json'), `${path}: no unreviewed generated schema`);
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(match[1]);
    assert(!JSON.stringify(schema).includes('aggregateRating'), `${path}: no unsupported ratings`);
  }
  for (const match of html.matchAll(/href="(\/[^"?#]*)[?#]?[^"\s]*"/g)) {
    const target = match[1].replace(/\/$/, '') || '/';
    if (target === '/' || fs.existsSync(`dist${target}`) || fs.existsSync(`dist${target}.html`)) continue;
    assert(config.rewrites.some(rule => rule.source === target) || config.redirects.some(rule => rule.source === target), `${path}: unhandled internal link ${target}`);
    linkCount++;
  }
}
const generated = fs.readdirSync('dist').filter(file => file.endsWith('.html') && !['index.html', 'app.html', '404.html'].includes(file) && !publicPages[`/${file.slice(0,-5)}`]);
for (const file of generated) {
  const html = fs.readFileSync(`dist/${file}`, 'utf8');
  assert(html.includes('content="noindex, follow"'), `${file}: noindex`);
  assert(html.includes(`rel="canonical" href="${siteOrigin}/${file.slice(0,-5)}"`), `${file}: canonical`);
}
const sitemap = fs.readFileSync('dist/sitemap.xml','utf8');
assert.equal((sitemap.match(/<loc>/g) || []).length, Object.keys(publicPages).length);
for (const path of Object.keys(publicPages)) assert(sitemap.includes(`<loc>${siteOrigin}${path}</loc>`));
assert(fs.readFileSync('dist/404.html','utf8').includes('noindex, follow'));
assert(!config.rewrites.some(rule => ['/(.*)', '/:path*'].includes(rule.source)), 'No universal SPA rewrite');
assert(config.cleanUrls, 'Static URLs resolve without .html extensions');
const download = fs.readFileSync('dist/download.html','utf8');
assert(download.includes('MobileApplication') && download.includes(playStoreUrl));
console.log(`SEO checks passed: ${Object.keys(publicPages).length} fully rendered core pages, ${generated.length} noindex service pages, internal links, JSON-LD, sitemap and routing configuration.`);
