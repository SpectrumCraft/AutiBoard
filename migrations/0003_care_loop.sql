-- Redesign chunks 4-6: check-ins, plans and practice notes. All of it is health data:
-- the Worker only writes or returns it while a parent in the family has given health consent,
-- and deletes it when the last consenting parent withdraws.

-- how often the family wants a check-in, in weeks
ALTER TABLE families ADD COLUMN checkin_weeks INTEGER NOT NULL DEFAULT 8;

CREATE TABLE checkins (
  id                TEXT PRIMARY KEY,
  family_id         TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  framework_version TEXT NOT NULL,
  dims              TEXT NOT NULL,             -- JSON array of dimension ids chosen for this check-in
  started_by        TEXT NOT NULL,
  started_at        INTEGER NOT NULL,
  completed_at      INTEGER                    -- NULL while unfinished
);
CREATE INDEX checkins_family ON checkins(family_id, started_at);

CREATE TABLE checkin_answers (
  checkin_id  TEXT NOT NULL REFERENCES checkins(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,                   -- framework.json question id, e.g. express.asking.1
  level       INTEGER CHECK (level IS NULL OR level BETWEEN 0 AND 3),   -- NULL = not sure
  answered_by TEXT NOT NULL,
  answered_at INTEGER NOT NULL,
  PRIMARY KEY (checkin_id, question_id)
);

CREATE TABLE plans (
  id         TEXT PRIMARY KEY,
  family_id  TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  checkin_id TEXT,
  focus      TEXT NOT NULL,                    -- JSON: [{ skill, reason: {en,no}, activities: [ids] }], at most 3
  created_by TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  review_at  INTEGER NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX plans_family ON plans(family_id, active, created_at);

CREATE TABLE practice_log (
  id          TEXT PRIMARY KEY,
  family_id   TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  skill_id    TEXT NOT NULL DEFAULT '',
  result      TEXT NOT NULL CHECK (result IN ('alone', 'help', 'not-today')),
  mood        TEXT CHECK (mood IS NULL OR mood IN ('calm', 'ok', 'upset')),
  note        TEXT NOT NULL DEFAULT '',
  low_energy  INTEGER NOT NULL DEFAULT 0,
  by_email    TEXT NOT NULL,
  at          INTEGER NOT NULL
);
CREATE INDEX practice_family ON practice_log(family_id, at);
