-- Run after schema.sql, analytics-v2.sql, and dashboard.sql.
CREATE TABLE IF NOT EXISTS fgs_owner_audit (
 id INTEGER PRIMARY KEY,
 code TEXT NOT NULL CHECK(length(code)=16),
 action TEXT NOT NULL CHECK(action IN ('disable','restore','delete')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;
CREATE TRIGGER IF NOT EXISTS fgs_owner_prevent_reused_slug BEFORE INSERT ON qr_links
WHEN EXISTS(SELECT 1 FROM fgs_owner_audit WHERE code=NEW.code AND action='delete')
BEGIN SELECT RAISE(ABORT,'Deleted link code cannot be reused'); END;