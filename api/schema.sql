PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS rooms (
  code TEXT PRIMARY KEY,
  host_token_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'finished')),
  game_number INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
  name TEXT NOT NULL COLLATE NOCASE,
  token_hash TEXT NOT NULL UNIQUE,
  joined_at INTEGER NOT NULL,
  UNIQUE (room_code, name)
);

CREATE TABLE IF NOT EXISTS room_decks (
  room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('priv', 'sanc', 'epoch', 'vip')),
  card_id INTEGER NOT NULL,
  position INTEGER NOT NULL,
  PRIMARY KEY (room_code, category, card_id),
  UNIQUE (room_code, category, position)
);

CREATE TABLE IF NOT EXISTS draws (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('priv', 'sanc', 'epoch', 'vip')),
  card_id INTEGER NOT NULL,
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  is_active INTEGER NOT NULL DEFAULT 0 CHECK (is_active IN (0, 1)),
  is_completed INTEGER NOT NULL DEFAULT 0 CHECK (is_completed IN (0, 1)),
  created_at INTEGER NOT NULL,
  UNIQUE (room_code, category, card_id)
);

CREATE INDEX IF NOT EXISTS idx_players_room ON players(room_code);
CREATE INDEX IF NOT EXISTS idx_draws_owner ON draws(room_code, player_id);
