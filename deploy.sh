#!/usr/bin/env bash
# Deploy CP la VPS: commit + push + build pe VPS cu health check ?i rollback automat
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
# vps-deploy.sh pulls, builds, restarts, health-checks and auto-rolls back on failure.
# Manual rollback: ssh $VPS_HOST "bash $VPS_PATH/scripts/vps-rollback.sh"
ssh -o ConnectTimeout=15 "$VPS_HOST" "git -C $VPS_PATH fetch -q origin $BRANCH && git -C $VPS_PATH checkout -q origin/$BRANCH -- scripts/vps-deploy.sh && APP_DIR=$VPS_PATH PM2_ID=$PM2_ID BRANCH=$BRANCH bash $VPS_PATH/scripts/vps-deploy.sh"

log "Deploy complet. Verifică https://curierulperfect.com"
