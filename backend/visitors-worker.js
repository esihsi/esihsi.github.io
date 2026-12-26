/**
 * Privacy-first public visitor location collector (Cloudflare Worker + KV).
 *
 * - Uses Cloudflare edge geolocation headers (request.cf) — zero external geo API.
 * - Never stores raw IP addresses, user agents, cookies, or personal identifiers.
 * - Stores only aggregated city/country counters in KV under key "summary".
 * - Locked via CORS to https://esihsi.github.io (adjust ALLOWED_ORIGINS if needed).
 *
 * Bindings required in Cloudflare Workers:
 *   - KV namespace binding name: VISITORS
 */

const ALLOWED_ORIGINS = new Set([
  'https://esihsi.github.io',
]);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://esihsi.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function json(data, request, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=30' : 'no-store',
      ...corsHeaders(request),
    },
  });
}

function cleanName(val, fallback) {
  if (!val || typeof val !== 'string') return fallback;
  return val.trim().slice(0, 80) || fallback;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (url.pathname !== '/visitors') {
      return json({ error: 'Not found' }, request, 404);
    }

    const stored = (await env.VISITORS.get('summary', { type: 'json' })) || {
      total: 0,
      updatedAt: null,
      locations: {},
    };

    if (request.method === 'POST') {
      const origin = request.headers.get('Origin') || '';
      if (origin && !ALLOWED_ORIGINS.has(origin)) {
        return json({ error: 'Origin not allowed' }, request, 403);
      }

      const cf = request.cf || {};
      const country = cleanName(cf.country, '');
      const city = cleanName(cf.city, 'Unknown');
      const lat = Number(cf.latitude);
      const lon = Number(cf.longitude);

      // Skip requests without valid country code (e.g., internal probes)
      if (!country || country === 'XX' || country === 'T1') {
        return json({ ok: true, skipped: true }, request);
      }

      const key = `${city}|${country}`;
      const existing = stored.locations[key] || {
        city,
        country,
        countryCode: country,
        lat: Number.isFinite(lat) ? +lat.toFixed(1) : null,
        lon: Number.isFinite(lon) ? +lon.toFixed(1) : null,
        count: 0,
      };

      existing.count += 1;
      stored.locations[key] = existing;
      stored.total = (stored.total || 0) + 1;
      stored.updatedAt = new Date().toISOString();

      await env.VISITORS.put('summary', JSON.stringify(stored));
      return json({ ok: true, total: stored.total }, request);
    }

    if (request.method === 'GET') {
      const list = Object.values(stored.locations)
        .sort((a, b) => b.count - a.count)
        .slice(0, 200);

      return json(
        {
          total: stored.total || 0,
          updatedAt: stored.updatedAt,
          locations: list,
        },
        request
      );
    }

    return json({ error: 'Method not allowed' }, request, 405);
  },
};
