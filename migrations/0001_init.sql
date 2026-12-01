-- D1 Schema for Hưng's Blog (Discord OAuth + Comments + User-Submitted Builds)

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  global_name TEXT,
  avatar TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  build_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  username TEXT NOT NULL,
  avatar TEXT,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_comments_build_created
  ON comments (build_id, created_at DESC);

CREATE TABLE IF NOT EXISTS user_builds (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  difficulty TEXT NOT NULL DEFAULT 'Trung bình',
  roles_json TEXT NOT NULL DEFAULT '[]',
  best_for_json TEXT NOT NULL DEFAULT '[]',
  weapons_json TEXT NOT NULL DEFAULT '[]',
  weapon_set_json TEXT,
  armor_set_json TEXT,
  priority_stats_json TEXT NOT NULL DEFAULT '[]',
  inner_ways_json TEXT NOT NULL DEFAULT '[]',
  mystic_arts_json TEXT NOT NULL DEFAULT '[]',
  owner_id TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_avatar TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_builds_created
  ON user_builds (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_builds_owner
  ON user_builds (owner_id);
