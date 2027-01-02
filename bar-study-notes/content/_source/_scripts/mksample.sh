#!/bin/bash
# Build a throwaway copy of the reader that holds only the sample chapter, for screenshots.
set -e
S=/tmp/claude-0/s/947319725202/scratchpad
SRC=/home/user/mbe/bar-study-notes
DST=$S/sample-site/bar-study-notes
rm -rf "$DST"; mkdir -p "$DST/content/torts"
cp "$SRC"/index.html "$SRC"/reader.css "$SRC"/reader.js "$SRC"/manifest.webmanifest "$DST"/
cp -r "$SRC"/tools "$DST"/
cp "$SRC"/content/skeleton.json "$DST"/content/
[ -f "$SRC"/content/drills.json ] && cp "$SRC"/content/drills.json "$DST"/content/
cp -r "$SRC"/content/glossary "$DST"/content/ 2>/dev/null || true
cp -r "$SRC"/content/outline "$DST"/content/ 2>/dev/null || true
cp "${1:-$SRC/content/exemplar-en.md}" "$DST"/content/torts/A-1.md
cd "$DST" && node tools/build.mjs torts | tail -12
