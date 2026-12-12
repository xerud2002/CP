#!/usr/bin/env bash
# Runs ON THE VPS (called by deploy.sh). Pulls, builds, restarts, health-checks
# and automatically rolls back to the previous build if anything fails.
set -euo pipefail

APP_DIR="${APP_DIR:-/root/curierul-perfect}"
PM2_ID="${PM2_ID:-1}"
BRANCH="${BRANCH:-main}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:3000/}"

cd "$APP_DIR"
PREV_SHA="$(git rev-parse HEAD)"

health_check() {
  for _ in $(seq 1 20); do
    if curl -fsS -o /dev/null --max-time 5 "$HEALTH_URL"; then return 0; fi
    sleep 3
  done
  return 1
}

rollback() {
  echo "!! Deploy failed - rolling back to $PREV_SHA"
  git reset --hard "$PREV_SHA"
  if [ -d .next.prev ]; then rm -rf .next && mv .next.prev .next; fi
  npm ci --no-audit --no-fund
  pm2 restart "$PM2_ID" --update-env
  health_check && echo "==> Rollback OK" || echo "!! Rollback health check failed"
  exit 1
}

echo "==> Current: $PREV_SHA"
git fetch -q origin "$BRANCH"
git reset --hard "origin/$BRANCH"
echo "==> Target:  $(git rev-parse HEAD)"

echo "$PREV_SHA" > .deploy-prev
rm -rf .next.prev
[ -d .next ] && cp -a .next .next.prev

trap rollback ERR
npm ci --no-audit --no-fund
npm run build
pm2 restart "$PM2_ID" --update-env
health_check
trap - ERR

pm2 save
echo "==> Deploy OK: $(git rev-parse --short HEAD)"