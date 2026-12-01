-- D1 Schema for User-Submitted Tips & Tricks

CREATE TABLE IF NOT EXISTS user_tips (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Mẹo chung',
  summary TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  owner_id TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_avatar TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_tips_created
  ON user_tips (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_tips_owner
  ON user_tips (owner_id);
