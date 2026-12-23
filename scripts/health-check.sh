#!/usr/bin/env bash
# ใช้: ./scripts/health-check.sh <url> [จำนวนครั้ง] [วินาทีที่เว้น]
set -euo pipefail
for _ in $(seq 1 "${2:-10}"); do
  if curl --fail --silent --show-error "$1"; then exit 0; fi
  sleep "${3:-3}"
done
echo "health check ไม่ผ่าน: $1" >&2
exit 1
