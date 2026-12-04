#!/usr/bin/env bash
# Redeploy the scruple.money static site to CT 238 on the Proxmox host.
# Override with PROXMOX_HOST=... CTID=... if the target changes.
set -euo pipefail

HOST="${PROXMOX_HOST:-root@192.168.0.100}"
CTID="${CTID:-238}"
REMOTE_TAR=/tmp/scruple-web-build.tar.gz

cd "$(dirname "$0")/.."

npm run build
tar czf "$REMOTE_TAR" -C build .
scp "$REMOTE_TAR" "$HOST:$REMOTE_TAR"

ssh "$HOST" "pct push $CTID $REMOTE_TAR $REMOTE_TAR && pct exec $CTID -- sh -c 'rm -rf /opt/scruple-web/* && tar xzf $REMOTE_TAR -C /opt/scruple-web && rm $REMOTE_TAR && nginx -t && systemctl reload nginx'"

rm -f "$REMOTE_TAR"
echo "Deployed to CT $CTID; https://scruple.money/"
