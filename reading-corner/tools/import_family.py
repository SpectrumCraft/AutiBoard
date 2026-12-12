#!/usr/bin/env python3
"""One-off: copy the photos in reading-corner/family-import/ into a family's account.

Before running: sign in to AutiBoard once and set up the family (account page),
and be logged in to Cloudflare (`npx wrangler login`). Then, from the repo root:
    python3 reading-corner/tools/import_family.py parent@example.com
Uploads each photo to R2 (EU) and adds it to D1, using the words in
family-import/vocab.json. Safe to re-run: photos already imported are skipped.
After it works, delete reading-corner/family-import/ from the repo.
"""
import json, pathlib, subprocess, sys, uuid

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "family-import"
DB, BUCKET = "autiboard", "autiboard-photos"

def q(s):
    return "'" + str(s).replace("'", "''") + "'"

def wrangler(*args):
    print("+ npx wrangler " + " ".join(args[:4]) + " …")
    subprocess.run(["npx", "wrangler", *args], check=True)

def main():
    if len(sys.argv) != 2 or "@" not in sys.argv[1]:
        sys.exit(__doc__)
    email = sys.argv[1].strip().lower()
    out = subprocess.run(["npx", "wrangler", "d1", "execute", DB, "--remote", "--json", "--command",
                          f"SELECT family_id FROM members WHERE email = {q(email)}"], check=True, capture_output=True, text=True).stdout
    if not json.loads(out)[0]["results"]:
        sys.exit(f"{email} has no family yet: sign in to AutiBoard and set it up on the account page first")
    words = json.loads((SRC / "vocab.json").read_text())["items"][0]["words"]
    rows, n = [], 0
    for sort, w in enumerate(words):
        name = pathlib.PurePosixPath(w.get("img", "")).name
        f = SRC / "photos" / name
        if not f.is_file():
            print(f"skip {w['id']}: no photo file ({name}); add it on the account page")
            continue
        word = w.get("word") or {}
        en, no = (word.get("en", ""), word.get("no", "")) if isinstance(word, dict) else ("", "")
        pid = str(uuid.uuid5(uuid.NAMESPACE_URL, "autiboard-import/" + email + "/" + w["id"]))
        wrangler("r2", "object", "put", f"{BUCKET}/photos/{pid}", "--file", str(f),
                 "--content-type", "image/jpeg", "--jurisdiction", "eu", "--remote")
        rows.append(
            "INSERT OR IGNORE INTO photos (id, family_id, word_en, word_no, emoji, sort, content_type, bytes, created_at) "
            f"SELECT {q(pid)}, family_id, {q(en)}, {q(no)}, {q(w.get('emoji', ''))}, {sort}, 'image/jpeg', {f.stat().st_size}, "
            f"CAST(unixepoch('subsec') * 1000 AS INTEGER) FROM members WHERE email = {q(email)};")
        n += 1
    if not rows:
        sys.exit("nothing to import")
    sql = SRC / "import.sql"
    sql.write_text("\n".join(rows) + "\n")
    wrangler("d1", "execute", DB, "--remote", "--file", str(sql))
    sql.unlink()
    print(f"done: {n} photos imported for {email}")

main()
