/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Site content loader.
   Reads the dashboard's keys from Supabase, caches them, and falls back to the copy
   committed in the repo. A database outage must never take the page down. */
(function () {
  var SUPABASE_URL = "https://iteczyffjacaxernesqf.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable__TA8c_Dniz-VLhG1NG-H8A_s89E4Bfk";
  var TTL_MS = 5 * 60 * 1000;
  var CACHE_KEY = "site-content-v1";

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var box = JSON.parse(raw);
      if (!box || !box.at || Date.now() - box.at > TTL_MS) return null;
      return box.data;
    } catch (e) { return null; }
  }

  function writeCache(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
  }

  function fallback() {
    return fetch("/ra-k7f3q9/content-default.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; });
  }

  function fromDb() {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return Promise.resolve(null);
    return fetch(SUPABASE_URL + "/rest/v1/portfolio_content?select=key,value", {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + SUPABASE_ANON_KEY }
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json().then(function (rows) {
        if (!Array.isArray(rows) || !rows.length) return null;
        var out = {};
        rows.forEach(function (row) { out[row.key] = row.value; });
        return out;
      });
    }).catch(function () { return null; });
  }

  window.siteContent = {
    ready: (function () {
      var cached = readCache();
      if (cached) return Promise.resolve(cached);
      return fromDb().then(function (data) {
        if (data) { writeCache(data); return data; }
        return fallback();
      });
    })()
  };
})();
