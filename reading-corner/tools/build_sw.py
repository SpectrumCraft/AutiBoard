#!/usr/bin/env python3
"""Stamp sw.js with a cache version and the app-shell file list.

Run before every release (Cloudflare Pages runs it as the build command):
    python3 reading-corner/tools/build_sw.py
VERSION is the git commit (WORKERS_CI_COMMIT_SHA or CF_PAGES_COMMIT_SHA on Cloudflare), so every
deploy gets a new cache name and old caches are deleted on activate.
"""
import os, re, subprocess, pathlib

SITE = pathlib.Path(__file__).resolve().parent.parent / "reading-site"
SHELL_EXT = {".html", ".js", ".css", ".json", ".png", ".svg", ".mp3", ".woff2"}
SKIP_DIRS = {"images", "images-for-see-say-folder"}  # images are cached as they are viewed
SKIP_FILES = {"sw.js"}

def version():
    v = os.environ.get("WORKERS_CI_COMMIT_SHA") or os.environ.get("CF_PAGES_COMMIT_SHA")
    if not v:
        try:
            v = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=SITE, text=True).strip()
        except Exception:
            v = "dev"
    return v[:8]

files = ["./"]
for p in sorted(SITE.rglob("*")):
    rel = p.relative_to(SITE)
    if p.is_file() and p.suffix in SHELL_EXT and rel.parts[0] not in SKIP_DIRS and rel.name not in SKIP_FILES:
        files.append(rel.as_posix())
        if rel.name == "index.html" and len(rel.parts) > 1:   # folder URL, e.g. skill-mapper/
            files.append(rel.parent.as_posix() + "/")

sw = SITE / "sw.js"
src = sw.read_text()
src = re.sub(r'const VERSION = ".*?";', f'const VERSION = "{version()}";', src)
listing = "".join(f'  "{f}",\n' for f in files)
src = re.sub(r"(// SHELL-START\n).*?(  // SHELL-END)", lambda m: m.group(1) + listing + m.group(2), src, flags=re.S)
sw.write_text(src)
print(f"sw.js: version {version()}, {len(files)} shell files")
