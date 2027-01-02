#!/bin/bash
# Make a sandbox copy of the reader, to try a change of design on the whole book without touching the
# repository (other work reads reader.css from the repository while it runs).
#   design/mksite.sh <destination dir> [theme id] [--link-content]
# The copy is <destination>/bar-study-notes. With a theme id, design/themes/<id>.css is appended to the copy's
# reader.css, which is enough to measure the figures under that theme.
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$1"; THEME="$2"
[ -n "$DEST" ] || { echo "用法：design/mksite.sh <目标目录> [方案 id]"; exit 2; }
mkdir -p "$DEST/bar-study-notes"
rm -rf "$DEST/bar-study-notes"; mkdir -p "$DEST/bar-study-notes"
tar -C "$SRC" --exclude='./.git' --exclude='./content/_source' --exclude='./design/compare' --exclude='./design/preview.html' --exclude='./design/site' -cf - . | tar -C "$DEST/bar-study-notes" -xf -
# The reader's icons and the pages it links to live one level up; the tests open essay.html, which needs them.
for f in study-notes-icons visuals.css visuals.js; do if [ -e "$SRC/../$f" ]; then cp -a "$SRC/../$f" "$DEST/"; fi; done
if [ -n "$THEME" ]; then
  printf '\n\n/* ===== design/themes/%s.css (layered for a trial) ===== */\n' "$THEME" >> "$DEST/bar-study-notes/reader.css"
  cat "$SRC/design/themes/$THEME.css" >> "$DEST/bar-study-notes/reader.css"
fi
echo "$DEST/bar-study-notes"
