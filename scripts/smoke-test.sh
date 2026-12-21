#!/usr/bin/env bash
# Runs the image with the same restrictions as the cluster and checks that the
# static site is served correctly: pages, a real 404, security headers and
# long caching for hashed assets.
#
# Usage: scripts/smoke-test.sh <image>
set -euo pipefail

image="${1:?usage: smoke-test.sh <image>}"

container="$(docker run -d --user 101 --cap-drop ALL --read-only --tmpfs /tmp -p 127.0.0.1::80 "$image")"
trap 'docker rm -f "$container" > /dev/null' EXIT
url="http://$(docker port "$container" 80/tcp)"
curl --silent --fail --retry 10 --retry-delay 1 --retry-all-errors --output /dev/null "$url/"

failed=0
check() { # description, command...
  local description="$1"; shift
  if "$@" > /dev/null 2>&1; then echo "ok: $description"; else echo "FAILED: $description" >&2; failed=1; fi
}
# Helpers below are called through check(), which ShellCheck cannot see.
# shellcheck disable=SC2329
status() { [[ "$(curl --silent --output /dev/null --write-out '%{http_code}' "$url$1")" == "$2" ]]; }
# shellcheck disable=SC2329
header() { grep -qi "^$2" <<< "$(curl --silent --head "$url$1")"; }

home="$(curl --silent "$url/")"
check "home page has the site title" grep -qF '<title>' <<< "$home"
check "home page is plain HTML (content without JavaScript)" grep -qF 'step by step' <<< "$home"
check "architecture diagram is in the HTML (no JavaScript needed)" grep -qF 'class="architecture' <<< "$home"
check "architecture page has the diagram" grep -qF 'class="architecture' <<< "$(curl --silent "$url/start/architecture/")"
check "introduction page returns 200" status /start/introduction/ 200
check "unknown page returns 404" status /no-such-page/ 404
check "404 page is the site's own page" grep -qF 'Cloud Native Lab Guide' <<< "$(curl --silent "$url/no-such-page/")"
check "search index is published" status /pagefind/pagefind.js 200
check "sitemap is published" status /sitemap-index.xml 200
check "X-Content-Type-Options header" header / 'X-Content-Type-Options: nosniff'
check "X-Frame-Options header" header / 'X-Frame-Options: SAMEORIGIN'
check "nginx version hidden" header / 'Server: nginx\s*$'

asset="$(grep -oE '/_astro/[^"]+\.css' <<< "$home" | head -n 1)"
check "hashed asset is cached as immutable" header "$asset" 'Cache-Control: public, max-age=31536000, immutable'

[[ "$failed" == 0 ]] && echo "smoke test passed"
exit "$failed"
