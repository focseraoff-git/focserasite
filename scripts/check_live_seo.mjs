import assert from 'node:assert/strict';
import { publicPages, siteOrigin } from '../src/seo/publicPages.mjs';
const base = new URL(process.argv[2] || siteOrigin);
if (base.protocol !== 'https:') throw new Error('Use the verified HTTPS deployment URL.');
const get = async path => {
  const response = await fetch(new URL(path, base), {redirect:'manual', signal:AbortSignal.timeout(30000)});
  return {path,status:response.status,headers:response.headers,body:await response.text()};
};
const pages = await Promise.all(Object.keys(publicPages).map(get));
if (pages.some(page => [401,403].includes(page.status))) throw new Error('Deployment protection requires authenticated verification.');
for (const page of pages) {
  assert.equal(page.status,200,`${page.path}: HTTP ${page.status}`);
  assert(page.body.includes(`href="${siteOrigin}${page.path}"`),`${page.path}: canonical`);
  assert(page.body.includes('<h1'),`${page.path}: initial heading`);
  assert(!/noindex/i.test(page.headers.get('x-robots-tag') || ''),`${page.path}: unexpected noindex header`);
  assert(page.body.includes('content="index, follow"'),`${page.path}: robots`);
}
const [missing, privatePage, generated, sitemap, robots, alias, social] = await Promise.all([
  get('/seo-verification-missing-page-8f2d9'),get('/account'),get('/advanced-app'),get('/sitemap.xml'),get('/robots.txt'),get('/product-services'),get('/images/focsera-social.jpg'),
]);
assert.equal(missing.status,404,'Unknown URL must return a real 404');
assert(privatePage.body.includes('noindex') || privatePage.headers.get('x-robots-tag')?.includes('noindex'),'Private route noindex');
assert.equal(generated.status,200,'Existing generated route preserved');
assert(generated.body.includes('content="noindex, follow"'),'Unreviewed generated route noindex');
assert.equal(sitemap.status,200); assert.equal((sitemap.body.match(/<loc>/g)||[]).length,Object.keys(publicPages).length);
assert(robots.body.includes(`${siteOrigin}/sitemap.xml`));
assert([307,308].includes(alias.status),'Replaced route must redirect');
assert(alias.headers.get('location')?.endsWith('/pilo'),'Relevant redirect destination');
assert.equal(social.status,200); assert(social.headers.get('content-type')?.includes('image/jpeg'));
console.log(`Live SEO verification passed at ${base.origin}: ${pages.length} core pages, canonical/robots metadata, sitemap, sharing image, redirect, private/generated noindex and real 404.`);

const association = await get('/.well-known/assetlinks.json');
assert.equal(association.status, 200, 'Android asset links must not redirect');
assert(association.headers.get('content-type')?.includes('application/json'), 'Android association must be served as JSON');
const records = JSON.parse(association.body);
assert(records.some(record => record.relation.includes('delegate_permission/common.handle_all_urls') && record.target.namespace === 'android_app' && record.target.package_name === 'com.focsera.focsera' && record.target.sha256_cert_fingerprints.includes('48:A0:14:31:AB:4E:49:64:2D:FC:57:9D:A0:BD:B7:52:50:F1:F0:6D:6F:12:7C:E8:96:2A:BA:5A:43:B1:B0:08')), 'Approved app association missing');
console.log('Android website association verified: direct HTTPS JSON response and supplied Play signing fingerprint.');
