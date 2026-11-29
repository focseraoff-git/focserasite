import assert from 'node:assert/strict';
import handler from '../api/public-service.js';
const id = '11111111-1111-4111-8111-111111111111';
process.env.VITE_SUPABASE_URL = 'https://catalog.example';
process.env.VITE_SUPABASE_ANON_KEY = 'public-anon-test';
async function request(query, method = 'GET') {
  const response = { headers: {}, setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.code = code; return this; }, send(body) { this.body = body; }, end() {} };
  await handler({ query, method }, response);
  return response;
}
globalThis.fetch = async url => {
  assert.equal(url.pathname, '/rest/v1/unified_packages');
  assert.equal(url.searchParams.get('is_active'), 'eq.true');
  assert.equal(url.searchParams.get('select'), 'name,description');
  return Response.json([{ name: '<script>unsafe</script>', description: 'A public creative package' }]);
};
let response = await request({ kind: 'package', id });
assert.equal(response.code, 200);
assert.ok(response.body.includes('&lt;script&gt;unsafe&lt;/script&gt;'));
assert.ok(!response.body.includes('<script>'));
assert.ok(response.body.includes('package=com.focsera.focsera'));
assert.equal((await request({ kind: 'package', id: 'web-006' })).code, 200);
globalThis.fetch = async url => {
  assert.equal(url.pathname, '/rest/v1/partner_profiles');
  assert.equal(url.searchParams.get('is_verified'), 'eq.true');
  assert.equal(url.searchParams.get('is_available'), 'eq.true');
  assert.equal(url.searchParams.get('select'), 'name,bio');
  return Response.json([]);
};
assert.equal((await request({ kind: 'service', id })).code, 404);
globalThis.fetch = async () => { throw new Error('offline'); };
response = await request({ kind: 'package', id });
assert.equal(response.code, 503);
assert.ok(response.body.includes('Retry'));
globalThis.fetch = async () => { throw new Error('must not fetch'); };
assert.equal((await request({ kind: 'booking', id })).code, 404);
assert.equal((await request({ kind: 'package', id: '../admin' })).code, 404);
assert.equal((await request({ kind: 'package', id }, 'POST')).code, 405);
console.log('Public service page checks passed: public projections, active filters, escaping, unavailable, offline retry, invalid/private routes and methods.');
