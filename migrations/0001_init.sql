-- AutiBoard accounts (Phase 3). One family per parent email; a family can have several parents.
CREATE TABLE families (
  id         TEXT PRIMARY KEY,
  child_name TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);

CREATE TABLE members (
  email      TEXT PRIMARY KEY,               -- lower-case, from Cloudflare Access
  family_id  TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  role       TEXT NOT NULL CHECK (role IN ('owner', 'parent')),
  added_at   INTEGER NOT NULL
);
CREATE INDEX members_family ON members(family_id);

-- Consent history (GDPR art. 7: we must be able to show when consent was given or withdrawn).
-- kind 'terms' = privacy notice accepted; 'health' = explicit consent for Skill Mapper scores (art. 9).
CREATE TABLE consents (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  email      TEXT NOT NULL,
  kind       TEXT NOT NULL CHECK (kind IN ('terms', 'health')),
  version    TEXT NOT NULL,
  granted    INTEGER NOT NULL,               -- 1 granted, 0 withdrawn
  at         INTEGER NOT NULL
);
CREATE INDEX consents_email ON consents(email, kind, at);

-- Saved progress and settings: one row per localStorage key, value is JSON text.
CREATE TABLE progress (
  family_id  TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  key        TEXT NOT NULL,
  value      TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (family_id, key)
);

-- Family photos. The image is in R2 under photos/<id>; word_en/word_no empty = a photo with no word.
CREATE TABLE photos (
  id           TEXT PRIMARY KEY,
  family_id    TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  word_en      TEXT NOT NULL DEFAULT '',
  word_no      TEXT NOT NULL DEFAULT '',
  emoji        TEXT NOT NULL DEFAULT '',
  sort         INTEGER NOT NULL DEFAULT 0,
  content_type TEXT NOT NULL,
  bytes        INTEGER NOT NULL,
  created_at   INTEGER NOT NULL
);
CREATE INDEX photos_family ON photos(family_id, sort);
