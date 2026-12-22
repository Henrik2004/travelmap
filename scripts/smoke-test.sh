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

fail() { echo "FAIL: $*" >&2; exit 1; }

docker run -d --name "$name" -p 127.0.0.1::80 \
  -e SQLITE_DATABASE=nextcloud \
  -e NEXTCLOUD_ADMIN_USER="${auth%%:*}" -e NEXTCLOUD_ADMIN_PASSWORD="${auth#*:}" \
  "nextcloud:$tag" >/dev/null

occ() { docker exec -u www-data "$name" php occ "$@"; }

for _ in $(seq 60); do
  if occ status 2>/dev/null | grep -q 'installed: true'; then break; fi
  sleep 2
done
occ status | grep -q 'installed: true' || fail "Nextcloud did not start"
occ status | grep 'versionstring'

docker exec -i -u www-data "$name" sh -c 'mkdir -p custom_apps && tar -xzf - -C custom_apps' < "$root/dist/travelmap.tar.gz"
occ app:enable travelmap

base="http://$(docker port "$name" 80/tcp | head -n1)/index.php/apps/travelmap"
call() { curl -sS --fail-with-body -u "$auth" -H 'OCS-APIRequest: true' -H 'Content-Type: application/json' "$@"; }

for _ in $(seq 15); do
  if call -o /dev/null "$base/" 2>/dev/null; then break; fi
  sleep 1
done

call "$base/" | grep -q 'id="travelmap-app"' || fail "page does not render"
call -X PUT -d '{"status":"lived","visitCount":3,"notes":"Grüße"}' "$base/api/v1/visits/AT" | grep -q '"status":"lived"' || fail "save"
call -X POST -d '{"visits":[{"countryCode":"FR","status":"visited"},{"countryCode":"JP","status":"wishlist"}]}' "$base/api/v1/import" | grep -q '"imported":2' || fail "import"
[ "$(call "$base/api/v1/visits" | grep -o '"countryCode"' | wc -l)" -eq 3 ] || fail "list"
call -X DELETE "$base/api/v1/visits/FR" | grep -q '"deleted":true' || fail "delete"
[ "$(curl -s -o /dev/null -w '%{http_code}' -u "$auth" -H 'OCS-APIRequest: true' -X PUT "$base/api/v1/visits/XX")" = 400 ] || fail "unknown country is accepted"
[ "$(curl -s -o /dev/null -w '%{http_code}' -H 'OCS-APIRequest: true' "$base/api/v1/visits")" = 401 ] || fail "API is readable without login"
if docker exec "$name" grep -h '"app":"travelmap"' data/nextcloud.log 2>/dev/null; then fail "errors in the log"; fi

echo "OK: nextcloud:$tag"
