const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Cache-Control': 'no-store'
};

const BOT = /bot|crawl|spider|slurp|bingpreview|google-inspectiontool|lighthouse|headless|facebookexternalhit|telegrambot|whatsapp/i;

async function shortHash(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).slice(0, 10).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

function pickSite(u) {
  const raw = (u.searchParams.get('s') || 'giftree.pages.dev').slice(0, 80);
  const clean = raw.replace(/[^a-zA-Z0-9._-]/g, '');
  return clean || 'giftree.pages.dev';
}

function json(obj, extra) {
  return new Response(JSON.stringify(obj), {
    headers: Object.assign({}, CORS, { 'Content-Type': 'application/json' }, extra || {})
  });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    const site = pickSite(url);

    if (url.pathname === '/hit') {
      const day = new Date().toISOString().slice(0, 10);
      const ip = req.headers.get('cf-connecting-ip') || '0.0.0.0';
      const ua = req.headers.get('user-agent') || '';
      if (BOT.test(ua)) return new Response('0', { headers: CORS });

      // 30 hits per IP per minute
      const cache = caches.default;
      const minute = Math.floor(Date.now() / 60000);
      const rlKey = new Request('https://cache.internal/rl/' + encodeURIComponent(ip) + '/' + minute);
      const rl = await cache.match(rlKey);
      const used = rl ? (parseInt(await rl.text(), 10) || 0) : 0;
      if (used >= 30) {
        return new Response('0', { status: 429, headers: Object.assign({}, CORS, { 'Retry-After': '60' }) });
      }
      ctx.waitUntil(cache.put(rlKey, new Response(String(used + 1), {
        headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'max-age=60' }
      })));

      // one real visit per IP+browser per 30 minutes
      const sessKey = new Request('https://cache.internal/sess/' + await shortHash(ip + '|' + ua));
      if (await cache.match(sessKey)) return new Response('1', { headers: CORS });
      ctx.waitUntil(cache.put(sessKey, new Response('1', {
        headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'max-age=1800' }
      })));

      try {
        await env.DB.batch([
          env.DB.prepare(
            'INSERT INTO totals(site,total) VALUES(?,1) ON CONFLICT(site) DO UPDATE SET total=total+1'
          ).bind(site),
          env.DB.prepare(
            'INSERT INTO daily(site,day,total) VALUES(?,?,1) ON CONFLICT(site,day) DO UPDATE SET total=total+1'
          ).bind(site, day)
        ]);
      } catch (e) {
        return new Response('0', { headers: CORS });
      }
      return new Response('1', { headers: CORS });
    }

    if (url.pathname === '/stats') {
      const cache = caches.default;
      const freshKey = new Request('https://cache.internal/fresh?s=' + site);
      const staleKey = new Request('https://cache.internal/stale?s=' + site);

      const fresh = await cache.match(freshKey);
      if (fresh) {
        const body = await fresh.text();
        return new Response(body, {
          headers: Object.assign({}, CORS, { 'Content-Type': 'application/json', 'X-Counter': 'fresh' })
        });
      }

      let total = null;
      try {
        const row = await env.DB.prepare('SELECT total FROM totals WHERE site=?').bind(site).first();
        if (row && row.total != null) total = Number(row.total);
      } catch (e) {
        total = null;
      }

      if (total == null) {
        const stale = await cache.match(staleKey);
        if (stale) {
          const body = await stale.text();
          return new Response(body, {
            headers: Object.assign({}, CORS, { 'Content-Type': 'application/json', 'X-Counter': 'stale' })
          });
        }
        try {
          const kv = await env.KV.get('last:' + site);
          if (kv != null && kv !== '') total = Number(kv);
        } catch (e) {}
      }

      if (total == null) {
        return json({ ok: false, site: site, total: null }, { 'X-Counter': 'unknown' });
      }

      const body = JSON.stringify({ ok: true, site: site, total: total });
      ctx.waitUntil(cache.put(freshKey, new Response(body, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=30' }
      })));
      ctx.waitUntil(cache.put(staleKey, new Response(body, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=604800' }
      })));
      return new Response(body, {
        headers: Object.assign({}, CORS, { 'Content-Type': 'application/json', 'X-Counter': 'db' })
      });
    }

    if (url.pathname === '/og.jpg' || url.pathname === '/og') {
      try {
        const buf = await env.KV.get('og', 'arrayBuffer');
        if (buf) {
          return new Response(buf, {
            headers: {
              'Content-Type': 'image/jpeg',
              'Cache-Control': 'public, max-age=3600',
              'Access-Control-Allow-Origin': '*'
            }
          });
        }
      } catch (e) {}
      return new Response('', { status: 404 });
    }

    return new Response('ok', { headers: CORS });
  }
};
