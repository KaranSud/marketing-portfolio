#!/bin/bash
# Renders the share cards from scripts/og/*.html into the files Next uses for link previews.
#   bash scripts/og/render.sh      (from portfolio-v3)
set -e
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
for c in home arm; do
  "$CH" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir="$t/p" --force-device-scale-factor=2 \
    --window-size=1200,630 --virtual-time-budget=8000 --screenshot="$t/$c.png" "file://$PWD/$c.html" >/dev/null 2>&1
  [ "$c" = home ] && dest=../../app || dest=../../app/$c
  (cd ../.. && node -e 'require("sharp")(process.argv[1]).resize(1200,630).jpeg({quality:88,chromaSubsampling:"4:4:4",mozjpeg:true}).toFile(process.argv[2])' "$t/$c.png" "scripts/og/$dest/opengraph-image.jpg")
  cp "$dest/opengraph-image.jpg" "$dest/twitter-image.jpg"
  ls -l "$dest/opengraph-image.jpg"
done
