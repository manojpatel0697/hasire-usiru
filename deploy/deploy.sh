#!/usr/bin/env bash
# Usage: ./deploy.sh <image:tag>. Goes back to the previous image if the new one is not healthy.
set -euo pipefail
export HOME="${HOME:-/root}" # Session Manager runs without one
cd "$(dirname "$0")"

new="$1"
old="$(cat current-image 2>/dev/null || true)"

start() { IMAGE="$1" docker compose up -d --wait --wait-timeout 90; }

# On EC2 the instance role signs in to the private registry; no password is stored.
case "$new" in
  *.amazonaws.com/*)
    host="${new%%/*}"
    region="$(echo "$host" | cut -d. -f4)"
    aws ecr get-login-password --region "$region" | docker login -u AWS --password-stdin "$host"
    ;;
esac

docker pull "$new"
if start "$new"; then
  echo "$new" > current-image
  docker image prune -af --filter "until=720h" >/dev/null
  echo "Now running $new"
else
  echo "New version is unhealthy." >&2
  IMAGE="$new" docker compose logs --tail 50 app >&2 || true
  if [ -n "$old" ]; then
    echo "Rolling back to $old" >&2
    start "$old"
  fi
  exit 1
fi
