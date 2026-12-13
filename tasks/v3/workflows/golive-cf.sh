#!/bin/bash
# Publish the checked-out portfolio-v3 to Cloudflare Pages (https://karansud.pages.dev). Run from any checkout:
#   bash tasks/v3/workflows/golive-cf.sh                       (live)
#   CF_BRANCH=preview bash tasks/v3/workflows/golive-cf.sh     (preview URL only, live site untouched)
# Static build, AVIF variants (cached in portfolio-v3/.cache/img), then a direct upload. Pages free plan: 20,000 files, 25 MB each.
set -e
cd "$(dirname "$0")/../../../portfolio-v3"
export CF_STATIC=1 NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://karansud.pages.dev}"
npx tsc --noEmit
npx next build --webpack
node scripts/build-images.mjs
# Byte-range worker for /Results/* videos (Safari needs 206); routes keep every other path static.
cp scripts/cf/_worker.js scripts/cf/_routes.json out/
v=$(find out/_i -type f | wc -l); [ "$v" -gt 5000 ] || { echo "Image variants missing from out/_i: $v"; exit 1; }
n=$(find out -type f | wc -l); [ "$n" -lt 20000 ] || { echo "Too many files for Pages: $n"; exit 1; }
# wrangler 3: newer 4.x turns a Pages deploy into a Workers build and rewrites the repo config.
# Runs from a fresh private folder so npm and wrangler read no config but their own.
out="$PWD/out"; d=$(mktemp -d); trap 'rm -rf "$d"' EXIT; cd "$d"; echo '{}' > package.json
npx --yes wrangler@3 pages deploy "$out" --project-name karansud --branch "${CF_BRANCH:-main}" --commit-dirty=true
