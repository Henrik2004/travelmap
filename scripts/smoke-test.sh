#!/usr/bin/env bash
# Installs the packaged app in a throwaway Nextcloud container and exercises its API.
# Usage: npm run package && scripts/smoke-test.sh [nextcloud image tag, default 35-apache]
set -euo pipefail

tag="${1:-35-apache}"
root="$(cd "$(dirname "$0")/.." && pwd)"
name="travelmap-smoke-$$"
auth="admin:smoke-Test-4711"

cleanup() { docker rm -fv "$name" >/dev/null 2>&1 || true; }
trap cleanup EXIT

fail() {
  echo "FAIL: $*" >&2
  docker logs --tail 40 "$name" >&2 || true
  exit 1
}

# Reads all input before matching. With pipefail, "command | grep -q" fails at random because
# grep exits on the first match and the command is then killed while still writing.
contains() { grep -F -- "$1" >/dev/null; }

docker run -d --name "$name" -p 127.0.0.1::80 \
  -e SQLITE_DATABASE=nextcloud \
  -e NEXTCLOUD_ADMIN_USER="${auth%%:*}" -e NEXTCLOUD_ADMIN_PASSWORD="${auth#*:}" \
  "nextcloud:$tag" >/dev/null

occ() { docker exec -u www-data "$name" php occ "$@"; }

# The web server only starts after the installation has finished
server="http://$(docker port "$name" 80/tcp | sed -n 1p)"
ready=false
for _ in $(seq 90); do
  if curl -s "$server/status.php" | contains '"installed":true'; then ready=true; break; fi
  sleep 2
done
[ "$ready" = true ] || fail "Nextcloud did not start"
occ status | grep 'versionstring'

docker exec -i -u www-data "$name" sh -c 'mkdir -p custom_apps && tar -xzf - -C custom_apps' < "$root/dist/travelmap.tar.gz"
occ app:enable travelmap

base="$server/index.php/apps/travelmap"
call() { curl -sS --fail-with-body -u "$auth" -H 'OCS-APIRequest: true' -H 'Content-Type: application/json' "$@"; }

# Running web processes may take a moment to notice the newly enabled app
for _ in $(seq 30); do
  if call -o /dev/null "$base/" >/dev/null 2>&1; then break; fi
  sleep 1
done

call "$base/" | contains 'id="travelmap-app"' || fail "page does not render"
call -X PUT -d '{"status":"lived","visitCount":3,"notes":"Grüße"}' "$base/api/v1/visits/AT" | contains '"status":"lived"' || fail "save"
call -X POST -d '{"visits":[{"countryCode":"FR","status":"visited"},{"countryCode":"JP","status":"wishlist"}]}' "$base/api/v1/import" | contains '"imported":2' || fail "import"
[ "$(call "$base/api/v1/visits" | grep -o '"countryCode"' | wc -l)" -eq 3 ] || fail "list"
call -X DELETE "$base/api/v1/visits/FR" | contains '"deleted":true' || fail "delete"
[ "$(curl -s -o /dev/null -w '%{http_code}' -u "$auth" -H 'OCS-APIRequest: true' -X PUT "$base/api/v1/visits/XX")" = 400 ] || fail "unknown country is accepted"
[ "$(curl -s -o /dev/null -w '%{http_code}' -H 'OCS-APIRequest: true' "$base/api/v1/visits")" = 401 ] || fail "API is readable without login"
if docker exec "$name" grep -h '"app":"travelmap"' data/nextcloud.log 2>/dev/null; then fail "errors in the log"; fi

echo "OK: nextcloud:$tag"
