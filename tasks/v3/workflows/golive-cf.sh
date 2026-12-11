#!/bin/bash
# Publish the checked-out portfolio-v3 to Cloudflare Pages (https://karansud.pages.dev). Run from any checkout:
#   bash tasks/v3/workflows/golive-cf.sh
# Static build, AVIF variants (cached in portfolio-v3/.cache/img), then a direct upload. Pages free plan: 20,000 files, 25 MB each.
set -e
cd "$(dirname "$0")/../../../portfolio-v3"
export CF_STATIC=1 NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://karansud.pages.dev}"
npx tsc --noEmit
npx next build --webpack
node scripts/build-images.mjs
n=$(find out -type f | wc -l); [ "$n" -lt 20000 ] || { echo "Too many files for Pages: $n"; exit 1; }
npx wrangler@4 pages deploy out --project-name karansud --branch main --commit-dirty=true
