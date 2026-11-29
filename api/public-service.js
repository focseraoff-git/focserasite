const playUrl = 'https://play.google.com/store/apps/details?id=com.focsera.focsera';
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g,
  character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

/** Public catalog reads use the anonymous key and RLS; never a service-role key. */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const { kind, id } = req.query;
  let status = 404;
  let title = 'Service unavailable';
  let description = 'This service is currently unavailable. Explore Focsera services or contact support for help.';
  let found = false;
  const valid = ['package', 'service'].includes(kind) &&
    typeof id === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(id);
  if (valid) {
    try {
      const origin = process.env.VITE_SUPABASE_URL;
      const key = process.env.VITE_SUPABASE_ANON_KEY;
      if (!origin || !key) throw new Error('Catalog configuration unavailable');
      const url = new URL(`/rest/v1/${kind === 'package' ? 'unified_packages' : 'partner_profiles'}`, origin);
      const cleanId = kind === 'package' ? id.replace(/^(pkg[-_]|package[-_])/i, '') : id.replace(/^home_/, '');
      // Partner IDs are UUIDs; package IDs also include catalog slugs (web-006).
      if (kind === 'package' || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanId)) {
        url.searchParams.set('id', `eq.${cleanId}`);
        url.searchParams.set('select', kind === 'package' ? 'name,description' : 'name,bio');
        url.searchParams.set(kind === 'package' ? 'is_active' : 'is_available', 'eq.true');
        if (kind === 'service') url.searchParams.set('is_verified', 'eq.true');
        url.searchParams.set('limit', '1');
        const response = await fetch(url, {
          headers: { apikey: key, Authorization: `Bearer ${key}` },
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error('Catalog request failed');
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('Invalid catalog response');
        const item = rows[0];
        if (item && typeof item.name === 'string' && item.name.trim()) {
          title = item.name;
          description = item.description || item.bio || 'Explore this creative service with Focsera.';
          found = true;
          status = 200;
        }
      }
    } catch {
      status = 503;
      title = 'Unable to load this service';
      description = 'Please check your connection and retry. You can also contact Focsera for help.';
    }
  }
  const publicPath = valid ? `/${kind}/${encodeURIComponent(id)}` : '/';
  const canonical = `https://www.focsera.in${publicPath}`;
  const appIntent = `intent://www.focsera.in${publicPath}#Intent;scheme=https;package=com.focsera.focsera;S.browser_fallback_url=${encodeURIComponent(playUrl)};end`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  if (status === 503) res.setHeader('Retry-After', '30');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>${escapeHtml(title)} | Focsera</title><meta name="description" content="${escapeHtml(description)}"><link rel="canonical" href="${escapeHtml(canonical)}"><style>body{font:18px/1.6 system-ui,sans-serif;color:#152033;background:#f5f8ff;margin:0}main{max-width:44rem;margin:4rem auto;padding:2rem}a{color:#0759db}h1{line-height:1.2}nav{display:flex;gap:1rem;flex-wrap:wrap}.cta{display:inline-block;background:#0759db;color:white;padding:.75rem 1.25rem;border-radius:.75rem;text-decoration:none}</style></head><body><main><a href="/">Focsera</a><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${found ? '<p>Creative services for personal moments and business projects. Services currently focus on Hyderabad. Confirm your exact service area, date, availability, scope, fees and terms in the app before booking.</p>' : ''}<nav>${found ? `<a class="cta" href="${escapeHtml(appIntent)}">Open in Android app</a>` : ''}${status === 503 ? `<a href="${escapeHtml(publicPath)}">Retry</a>` : ''}<a href="${playUrl}">Get Focsera on Google Play</a><a href="/contact">Contact support</a><a href="/">Explore services</a></nav></main></body></html>`;
  res.status(status);
  return req.method === 'HEAD' ? res.end() : res.send(html);
}
