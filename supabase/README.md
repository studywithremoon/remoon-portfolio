# Site content store

`site_content.sql` creates the table the dashboard writes to and the public pages read from.

- `site_content` — one row per key, JSON value, plus `updated_at` / `updated_by`.
- `site_content_log` — every insert, update and delete with the account that made it.
- RLS — anyone can read (the pages need it); only `remooesam8@gmail.com` can write.
- Keys in v1: `projects`, `pricing`, `home`.

Pages read the key, cache it, and fall back to the copy committed in the repo if the table is
unreachable. A database outage must never take the site down.
