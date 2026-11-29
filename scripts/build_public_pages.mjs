import fs from 'node:fs';
import { createServer } from 'vite';
import { publicPages, siteOrigin, playStoreUrl, structuredDataFor, serviceMetadata } from '../src/seo/publicPages.mjs';
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const json = data => JSON.stringify(data).replaceAll('<', '\\u003c');
const shell = fs.readFileSync('dist/index.html', 'utf8');
if (!shell.includes('<div id="root"></div>')) throw new Error('Run npm run build to regenerate the Vite shell before prerendering.');
const production = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
function pageHtml(path, title, description, body, indexable = false) {
  const url = siteOrigin + path;
  let html = shell.replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<script id="focsera-site-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script id="focsera-site-structured-data" type="application/ld+json">${json(structuredDataFor(path))}</script>`);
  for (const [key, value] of Object.entries({'og:url':url,'og:title':title,'og:description':description,'twitter:title':title,'twitter:description':description})) {
    html = html.replace(new RegExp(`(<meta (?:property|name)="${key}" content=")[^"]*("\\s*/>)`), (_, before, after) => before + escape(value) + after);
  }
  html = html.replace('</head>', `<meta name="robots" content="${indexable && production ? 'index' : 'noindex'}, follow" /></head>`);
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}
const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' });
let generatedCount = 0;
try {
  const { render } = await server.ssrLoadModule('/scripts/prerender.tsx');
  for (const [path, [title, description]] of Object.entries(publicPages)) {
    const html = pageHtml(path, title, description, render(path), true);
    fs.writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, html);
  }
  const { seoPageDataMap } = await server.ssrLoadModule('/src/data/seoPageData.ts');
  for (const [slug, data] of Object.entries(seoPageDataMap)) {
    if (!/^[a-z0-9-]+$/.test(slug) || publicPages[`/${slug}`]) throw new Error(`Invalid or conflicting service slug: ${slug}`);
    const [title, description] = serviceMetadata(data);
    const body = `<main style="max-width:72rem;margin:4rem auto;padding:1.5rem;font-family:system-ui;line-height:1.7"><a href="/">Focsera</a><h1>${escape(data.name)}</h1><p>${escape(data.bio)}</p><p><a href="/contact">Discuss availability and your project quotation</a></p><p><a href="${playStoreUrl}">Explore services in the Focsera app</a></p></main>`;
    fs.writeFileSync(`dist/${slug}.html`, pageHtml(`/${slug}`, title, description, body));
    generatedCount++;
  }
} finally { await server.close(); }
// Only explicit application routes receive this shell. Unknown paths fall through
// to the hosting provider's real 404 response rather than the homepage.
const app = pageHtml('/app', 'Focsera', 'Focsera services and your account.', '')
  .replace(/<link rel="canonical"[^>]*>/, '');
fs.writeFileSync('dist/app.html', app);
fs.writeFileSync('dist/404.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found | Focsera</title></head><body style="font-family:system-ui;max-width:48rem;margin:5rem auto;padding:1.5rem"><main><h1>Page not found</h1><p>This address is unavailable. Explore our services or contact Focsera for help.</p><a href="/">Back to Focsera</a> · <a href="/contact">Contact support</a></main></body></html>');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(publicPages).map(path => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync('dist/sitemap.xml', sitemap);
fs.writeFileSync('public/sitemap.xml', sitemap);
console.log(`Prerendered ${Object.keys(publicPages).length} core pages; prepared ${generatedCount} noindex service routes, 404 page and sitemap.`);
