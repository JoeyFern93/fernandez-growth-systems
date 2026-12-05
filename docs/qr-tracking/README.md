# FGS tracked QR links (not live)
Original direct-link QR codes remain unchanged. Only newly generated /r/ codes can count visits.
1. In Cloudflare, create a dedicated D1 database for FGS, not a client database; apply schema.sql.
2. Confirm the deploy project uses the repo root for top-level Pages Functions and site/ for static output.
3. Bind QR_DB, add a randomly generated high-entropy QR_ADMIN_TOKEN as an encrypted secret. Preview should use a separate DB and secret. Keep account permissions owner-only.
4. Deploy and test the QR owner page at /tools/qr-tracking/. Verify missing/bad key rejection, HTTPS exact host allowlist, report visibility, and a known test QR redirect followed by a one-count increase. Counts are daily UTC and approximate, not unique visitors. Disable a compromised link in D1 by setting active = 0. Do not use anonymous URL creation or accept a destination parameter on the redirect route.
5. Optional later: create/confirm a separate FGS GA4 property under Joe's authorized business identity. Do not connect Heatmap, GA4 or existing Hideaway datasets until ownership, event/consent policy and retention are defined. Use aggregated counts as the source of record.
