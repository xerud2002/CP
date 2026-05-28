#!/usr/bin/env bash
# Deploy CP la VPS: commit + push + git pull + build + pm2 restart
# Usage:  ./deploy.sh "mesaj commit"   (mesajul e opțional, default = timestamp)
set -euo pipefail

VPS_HOST="root@87.106.143.64"
VPS_PATH="/root/curierul-perfect"
PM2_ID="1"                 # id-ul procesului pm2 (curierul-perfect online)
BRANCH="main"

# Culori
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
log() { echo -e "${GREEN}==>${NC} $1"; }
warn() { echo -e "${YELLOW}!!${NC} $1"; }
err() { echo -e "${RED}xx${NC} $1" >&2; }

MSG="${1:-deploy $(date +%Y-%m-%d_%H:%M)}"

# 1. Commit local dacă există modificări
if [[ -n "$(git status --porcelain)" ]]; then
  log "Commit modificări locale: \"$MSG\""
  git add -A
  git commit -m "$MSG"
else
  warn "Nimic de commitat - working tree clean."
fi

# 2. Push pe GitHub
log "Push pe origin/$BRANCH"
git push origin "$BRANCH"

# 3. Deploy pe VPS
log "Deploy pe VPS ($VPS_HOST)"
ssh -o ConnectTimeout=15 "$VPS_HOST" bash -s <<EOF
set -e
cd "$VPS_PATH"
echo "==> git pull"
git pull origin $BRANCH
echo "==> npm install"
npm install --no-audit --no-fund
echo "==> next build"
npm run build
echo "==> pm2 restart $PM2_ID"
pm2 restart $PM2_ID --update-env
pm2 save
echo "==> Done."
EOF

log "Deploy complet. Verifică https://curierulperfect.com"
