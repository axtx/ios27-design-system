#!/usr/bin/env python3
"""Build the uploadable skill zips in dist/ from skills/ios27-design-system.

  dist/ios27-design-system.zip
      The skill folder as it is. For Claude and ChatGPT, which want one
      top-level folder with SKILL.md inside it.

  dist/ios27-design-system-gemini.zip
      The same files for the Gemini app, which wants SKILL.md at the top of
      the zip and rejects .ts files. The TypeScript declarations ship as
      index.d.ts.txt, and the two mentions of the file are updated to match.

Run it after any change to the skill:

  python3 tools/package.py            rebuild both zips
  python3 tools/package.py --check    exit 1 if a zip is missing or out of date
"""

import io
import os
import sys
import zipfile

NAME = "ios27-design-system"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = os.path.join(ROOT, "skills", NAME)
DIST = os.path.join(ROOT, "dist")

SKIP_NAMES = {".DS_Store", "Thumbs.db"}
SKIP_DIRS = {"__pycache__"}
FIXED_TIME = (1980, 1, 1, 0, 0, 0)  # same bytes on every build

TS_FILE = "assets/components/index.d.ts"
TS_RENAMED = TS_FILE + ".txt"
# The Gemini app refuses an upload that holds any of these.
GEMINI_REJECTS = (
    ".ts", ".tsx", ".jsx", ".cs", ".kt", ".kts", ".php", ".r", ".rb", ".scala",
    ".swift", ".sql", ".pyc", ".zip", ".doc", ".xls", ".ppt", ".raw",
)


def skill_files():
    """Every file of the skill as (relative path, bytes, is executable)."""
    out = []
    for folder, dirs, files in os.walk(SKILL):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
        for name in sorted(files):
            if name in SKIP_NAMES or name.endswith(".pyc"):
                continue
            path = os.path.join(folder, name)
            rel = os.path.relpath(path, SKILL).replace(os.sep, "/")
            with open(path, "rb") as f:
                out.append((rel, f.read(), os.access(path, os.X_OK)))
    return sorted(out)


def for_gemini(files):
    out = []
    for rel, data, executable in files:
        if rel == TS_FILE:
            rel = TS_RENAMED
        elif rel.endswith(".md"):
            data = data.replace(b"index.d.ts", b"index.d.ts.txt")
        if rel.lower().endswith(GEMINI_REJECTS):
            sys.exit(f"package.py: the Gemini app would reject {rel}")
        out.append((rel, data, executable))
    return sorted(out)


def build(files, prefix=""):
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as z:
        for rel, data, executable in files:
            info = zipfile.ZipInfo(prefix + rel, FIXED_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3  # Unix, so the mode below is kept
            info.external_attr = (0o755 if executable else 0o644) << 16
            z.writestr(info, data)
    return buffer.getvalue()


def main():
    check = "--check" in sys.argv[1:]
    files = skill_files()
    if not any(rel == "SKILL.md" for rel, _, _ in files):
        sys.exit(f"package.py: no SKILL.md in {SKILL}")

    targets = {
        f"{NAME}.zip": build(files, prefix=NAME + "/"),
        f"{NAME}-gemini.zip": build(for_gemini(files)),
    }

    stale = []
    os.makedirs(DIST, exist_ok=True)
    for name, data in targets.items():
        path = os.path.join(DIST, name)
        current = None
        if os.path.exists(path):
            with open(path, "rb") as f:
                current = f.read()
        if current == data:
            print(f"up to date  dist/{name}")
        elif check:
            stale.append(name)
            print(f"out of date dist/{name}")
        else:
            with open(path, "wb") as f:
                f.write(data)
            print(f"wrote       dist/{name}  ({len(files)} files, {len(data) // 1024} KB)")

    if stale:
        sys.exit(1)


if __name__ == "__main__":
    main()
