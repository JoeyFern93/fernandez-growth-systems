-- Apply after schema.sql; admin-only legacy links have no owner mapping.
CREATE TABLE IF NOT EXISTS qr_dashboard_owners (
  code TEXT PRIMARY KEY REFERENCES qr_links(code) ON DELETE CASCADE,
  owner TEXT NOT NULL CHECK(length(owner)=64)
) STRICT;
CREATE INDEX IF NOT EXISTS qr_dashboard_by_owner ON qr_dashboard_owners(owner);
CREATE TABLE IF NOT EXISTS qr_dashboard_tokens (
  digest TEXT PRIMARY KEY CHECK(length(digest)=64),
  owner TEXT NOT NULL CHECK(length(owner)=64),
  kind TEXT NOT NULL CHECK(kind IN ('login','session')),
  expires INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS qr_dashboard_token_expiry ON qr_dashboard_tokens(expires);
CREATE TABLE IF NOT EXISTS qr_dashboard_rate (
  bucket TEXT PRIMARY KEY CHECK(length(bucket)=64),
  n INTEGER NOT NULL,
  expires INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS qr_dashboard_rate_expiry ON qr_dashboard_rate(expires);
