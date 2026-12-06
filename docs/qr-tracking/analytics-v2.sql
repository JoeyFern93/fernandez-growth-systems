-- Apply separately to preview and production; safe to run again.
-- Only counters are persisted; each report dimension has independent buckets.
CREATE TABLE IF NOT EXISTS qr_detail_daily (
  code TEXT NOT NULL REFERENCES qr_links(code),
  day TEXT NOT NULL CHECK(length(day)=10),
  dimension TEXT NOT NULL CHECK(dimension IN ('hour','location','device','os','browser','source')),
  bucket TEXT NOT NULL CHECK(length(bucket) BETWEEN 1 AND 32),
  opens INTEGER NOT NULL DEFAULT 0 CHECK(opens >= 0),
  PRIMARY KEY(code,day,dimension,bucket)
) STRICT;
CREATE INDEX IF NOT EXISTS qr_detail_daily_expiry ON qr_detail_daily(day);
