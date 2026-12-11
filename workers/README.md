# Deployed Cloudflare Workers (source copies)

These are copies of the live Workers, pulled from the Cloudflare API so the code is versioned and maintainable.
The live Workers are the source of truth; deploy from here only after copying a change back to Cloudflare.

## remoon-counter
- Script: `remoon-counter` (account a0a7f3becf4f6d95e07ae0e8668d7498), entry `worker.js`.
- Bindings: KV `remoon-visits`, D1 database.
- Serves `/hit`, `/stats`, and `/counter.js`.
- Security headers (CSP) for the counter pages are set by the Pages project `_headers` file, not by this Worker.

## rafeeq-ask
- Script: `rafeeq-ask`, entry `worker.mjs`, compatibility date 2026-11-01.
- Bindings: Workers AI (`AI`), rate limit (`ASK_RL`, 10 requests / 60s), KV (`LIMITS`, namespace 617868e061454e81a209f639c888cf40).
- Per-IP rate limit runs before the request body is read, so malformed requests are counted too.
