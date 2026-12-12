-- Redesign chunk 2: caregiver role, per-caregiver progress visibility, invite-only new families.
-- SQLite cannot change a CHECK constraint in place, so members is rebuilt.
PRAGMA defer_foreign_keys = true;

CREATE TABLE members_new (
  email            TEXT PRIMARY KEY,           -- lower-case, from Cloudflare Access
  family_id        TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  role             TEXT NOT NULL CHECK (role IN ('owner', 'parent', 'caregiver')),
  can_see_progress INTEGER NOT NULL DEFAULT 0,  -- caregivers only: may see check-in results (health data)
  added_at         INTEGER NOT NULL
);
INSERT INTO members_new (email, family_id, role, added_at) SELECT email, family_id, role, added_at FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;
CREATE INDEX members_family ON members(family_id);

-- Emails the site admin has invited to start a new family (used only when ADMIN_EMAILS is set).
CREATE TABLE signup_invites (
  email      TEXT PRIMARY KEY,
  invited_at INTEGER NOT NULL,
  used_at    INTEGER
);

-- Who saved each progress value last (practice notes will show who wrote them).
ALTER TABLE progress ADD COLUMN updated_by TEXT NOT NULL DEFAULT '';
