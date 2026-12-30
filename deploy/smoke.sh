#!/usr/bin/env bash
# Checks that the website and backend on this machine really answer.
set -uo pipefail
WEB=http://127.0.0.1:3002 API=http://127.0.0.1:4001 failed=0

expect() { # expect <code> <url>
  local got
  got=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$2")
  if [ "$got" = "$1" ]; then echo "ok   $got $2"; else echo "FAIL $got (wanted $1) $2"; failed=1; fi
}

expect 200 "$API/health"
expect 200 "$API/api/posts?limit=1"      # reads the database
expect 401 "$API/api/internal/chat-knowledge"
for page in / /services /about /contact /careers /blog /admin/login /sitemap.xml; do expect 200 "$WEB$page"; done
expect 405 "$WEB/api/chat"

# The pages are useless without their scripts, styles and pictures.
html=$(curl -s -m 20 "$WEB/")
for kind in js css; do
  file=$(grep -oE "/_next/static/[^\"' ]+\.$kind" <<<"$html" | head -1)
  expect 200 "$WEB${file:-/no-$kind-file-on-the-home-page}"
done
expect 200 "$WEB/favicon.ico"
exit $failed
