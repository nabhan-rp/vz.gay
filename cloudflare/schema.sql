-- Cloudflare D1 Schema for vz.gay Ecosystem Portal
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  primary_domain TEXT NOT NULL,
  alt_domains TEXT DEFAULT '[]',
  category TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('live', 'development', 'coming_soon')),
  name_id TEXT NOT NULL,
  name_en TEXT NOT NULL,
  tagline_id TEXT NOT NULL,
  tagline_en TEXT NOT NULL,
  description_id TEXT NOT NULL,
  description_en TEXT NOT NULL,
  client_domain_patterns TEXT DEFAULT '[]',
  redirect_rules TEXT DEFAULT '[]',
  live_children TEXT DEFAULT '[]',
  architecture_notes_id TEXT DEFAULT '',
  architecture_notes_en TEXT DEFAULT '',
  sponsor TEXT DEFAULT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS redirect_rules (
  id TEXT PRIMARY KEY,
  source_host TEXT NOT NULL UNIQUE,
  target_url TEXT NOT NULL,
  status_code INTEGER NOT NULL DEFAULT 301,
  service_id TEXT NOT NULL
);

INSERT OR REPLACE INTO redirect_rules (id, source_host, target_url, status_code, service_id) VALUES
  ('redir-kaca-blog', 'kaca.blog', 'https://go-blog.vz.gay', 301, 'go-blog');

-- Portal User Bookmarks (Favorite Services) supporting Akun VZ sub, legacy sub, and email lookup
CREATE TABLE IF NOT EXISTS user_bookmarks (
  id TEXT PRIMARY KEY,
  user_sub TEXT NOT NULL,
  legacy_auth0_sub TEXT DEFAULT NULL,
  user_email TEXT DEFAULT NULL,
  service_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_sub, service_id)
);

CREATE INDEX IF NOT EXISTS idx_user_bookmarks_sub ON user_bookmarks(user_sub);
CREATE INDEX IF NOT EXISTS idx_user_bookmarks_legacy_sub ON user_bookmarks(legacy_auth0_sub);
CREATE INDEX IF NOT EXISTS idx_user_bookmarks_email ON user_bookmarks(LOWER(user_email));

-- Portal User Preferences (Language, Theme, Default Directory Filter)
CREATE TABLE IF NOT EXISTS user_preferences (
  user_sub TEXT PRIMARY KEY,
  legacy_auth0_sub TEXT DEFAULT NULL,
  user_email TEXT DEFAULT NULL,
  preferred_lang TEXT DEFAULT 'id',
  preferred_theme TEXT DEFAULT 'system',
  default_filter TEXT DEFAULT 'all',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_user_preferences_legacy_sub ON user_preferences(legacy_auth0_sub);
CREATE INDEX IF NOT EXISTS idx_user_preferences_email ON user_preferences(LOWER(user_email));


