#!/usr/bin/env python3
"""Check the content files in reading-site/data/ before they reach the tablet.

    pip install jsonschema        # once (the GitHub Action does this)
    python3 reading-corner/tools/check_data.py

Errors (exit code 1):
  - a file is not valid JSON, or does not match its entry in schema/data.schema.json
  - two items in the same list share an id
  - a picture path does not exist and there is no emoji to show instead
Warnings: a picture is missing but an emoji / pic is shown until it is added.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "reading-site"
DATA = SITE / "data"
SCHEMA = json.loads((ROOT / "schema" / "data.schema.json").read_text())
IMG_KEYS = {"img", "coverImg", "cover"}
FALLBACK_KEYS = {"emoji", "pic", "icon", "e"}

errors, warnings = [], []

def schema_name(path):
    rel = path.relative_to(DATA).as_posix()
    if rel == "family/profile.json":
        return "profile"
    if rel.startswith("family/"):
        return "pack"
    name = path.stem
    if name.startswith("story-"):
        return "story"
    return name if name in SCHEMA["$defs"] else "list"

def validate(path, data):
    try:
        import jsonschema
    except ImportError:
        warnings.append("jsonschema is not installed: schema check skipped (pip install jsonschema)")
        return
    name = schema_name(path)
    schema = dict(SCHEMA, **{"$ref": "#/$defs/" + name})
    v = jsonschema.Draft202012Validator(schema)
    for e in sorted(v.iter_errors(data), key=lambda e: list(e.absolute_path)):
        where = "/".join(str(p) for p in e.absolute_path) or "(top)"
        errors.append(f"{path.relative_to(SITE)}: {where}: {e.message[:200]}")

def walk(path, v, where, base=""):
    if isinstance(v, list):
        ids = [x.get("id") for x in v if isinstance(x, dict) and "id" in x]
        dup = sorted({i for i in ids if ids.count(i) > 1})
        if dup:
            errors.append(f"{path.relative_to(SITE)}: {where or '(top)'}: duplicate ids {dup}")
        for k, x in enumerate(v):
            walk(path, x, f"{where}/{k}", base)
    elif isinstance(v, dict):
        base = v.get("dir", base)
        for k, x in v.items():
            if k in IMG_KEYS and isinstance(x, str) and not x.startswith("data:") and ("/" in x or "." in x[-5:]):
                f = SITE / (x if x.startswith("images/") else base + x)
                if not f.is_file():
                    msg = f"{path.relative_to(SITE)}: {where}/{k}: missing picture {f.relative_to(SITE)}"
                    (warnings if FALLBACK_KEYS & v.keys() else errors).append(msg)
            walk(path, x, f"{where}/{k}", base)

files = sorted(DATA.rglob("*.json"))
for path in files:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f"{path.relative_to(SITE)}: not valid JSON: {e}")
        continue
    validate(path, data)
    walk(path, data, "")

for w in sorted(set(warnings)):
    print("warning:", w)
for e in errors:
    print("ERROR:", e)
print(f"{len(files)} files checked, {len(errors)} errors, {len(set(warnings))} warnings")
sys.exit(1 if errors else 0)
