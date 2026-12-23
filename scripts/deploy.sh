#!/usr/bin/env bash
# deploy จำลอง: รัน image ของเวอร์ชันที่ระบุเป็น container บนเครื่องนี้
# ใช้: IMAGE=<ชื่อ image> PORT=8080 ./scripts/deploy.sh <environment> <version>
set -euo pipefail
target="${1:?ระบุ environment}"
version="${2:?ระบุเวอร์ชัน}"
docker pull --quiet "${IMAGE:?}:${version}"
docker rm --force "web-${target}" >/dev/null 2>&1 || true
docker run --detach --name "web-${target}" --publish "${PORT:-8080}:80" "${IMAGE}:${version}" >/dev/null
echo "${target} ใช้เวอร์ชัน ${version}"
