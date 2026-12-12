#!/usr/bin/env bash
# Runs ON THE VPS. Restores the build and commit that were live before the last deploy.
set -euo pipefail

APP_DIR="${APP_DIR:-/root/curierul-perfect}"
PM2_ID="${PM2_ID:-1}"
cd "$APP_DIR"

if [ ! -f .deploy-prev ] || [ ! -d .next.prev ]; then
  echo "!! No previous deploy recorded (.deploy-prev / .next.prev missing)"; exit 1
fi

PREV_SHA="$(cat .deploy-prev)"
echo "==> Rolling back $(git rev-parse --short HEAD) -> ${PREV_SHA:0:7}"
git reset --hard "$PREV_SHA"
rm -rf .next && mv .next.prev .next
rm -f .deploy-prev
npm ci --no-audit --no-fund
pm2 restart "$PM2_ID" --update-env
pm2 save
echo "==> Rollback done"