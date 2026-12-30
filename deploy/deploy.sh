#!/usr/bin/env bash
# Puts one version of the website live on this server. GitHub runs it over SSH.
#
#   bash deploy/deploy.sh <commit>    put that version live
#   bash deploy/deploy.sh restart     start the live version again, after editing a settings file
#   bash deploy/deploy.sh rollback    go back to the version before this one
#
# The GitHub key can only run this script (see deploy/README.md), so the words it
# sends arrive in SSH_ORIGINAL_COMMAND and a one-hour download token arrives on stdin.

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
STATE=/var/lib/modern-eyelevel
BACKUPS=/var/backups/eyelevel
IMAGES=(ghcr.io/eyeleveltech/modern-eyelevel-api ghcr.io/eyeleveltech/modern-eyelevel-web)
PM2_APPS=(eyelevel-cms-api eyelevel-web)

die() { echo "STOPPED: $*" >&2; exit 1; }
dc() { IMAGE_TAG=$1 docker compose -f "$ROOT/docker-compose.prod.yml" "${@:2}"; }

# Starts a version, waits until it is healthy, then checks the pages.
start() {
  local old up id
  old=" $(dc "$1" ps -aq | tr '\n' ' ')"
  dc "$1" up -d --force-recreate --wait --wait-timeout 150 &
  up=$!
  while sleep 2; kill -0 "$up" 2>/dev/null; do
    for id in $(dc "$1" ps -aq); do
      case "$old" in *" $id "*) continue ;; esac
      if [ "$(docker inspect -f '{{.RestartCount}}' "$id" 2>/dev/null || echo 0)" -ge 5 ]; then
        echo "It keeps crashing, so there is no point in waiting longer."
        kill "$up" 2>/dev/null; wait "$up" 2>/dev/null
        return 1
      fi
    done
  done
  wait "$up" && bash "$ROOT/deploy/smoke.sh"
}

pm2_running() { command -v pm2 >/dev/null && [ -n "$(pm2 pid "$1" 2>/dev/null | grep -E '^[1-9]' || true)" ]; }

put_old_version_back() {
  echo "The new version did not start properly. Its last messages:"
  dc "$1" logs --tail 40 || true
  if [ -n "$2" ]; then
    start "$2" || die "the old version $2 did not start either. The website may be down."
  else
    dc "$1" down || true
    [ ${#stopped_pm2[@]} -gt 0 ] && pm2 start "${stopped_pm2[@]}" 9>&-
  fi
  die "the old version is live again."
}

main() {
  set -Eeuo pipefail
  umask 027
  unset DATABASE_URL PORT NODE_ENV
  cd "$ROOT"
  mkdir -p "$STATE" "$BACKUPS" && chmod 700 "$BACKUPS"
  # If the connection to GitHub drops halfway, finish the job instead of leaving the
  # website switched off. Everything printed is also kept in deploy.log.
  trap '' HUP PIPE
  exec > >(exec tee -a --output-error=warn "$STATE/deploy.log" 2>/dev/null) 2>&1
  echo "--- $(date '+%F %T') ${SSH_ORIGINAL_COMMAND:-$*}" | tr -cd '[:alnum:] :\n-' | cut -c1-120
  # If the website already keeps its chat files in a folder of its own, go on using it.
  CHAT_DATA_DIR=$(sed -n 's/^DATA_DIR=//p' frontend/.env.local | tail -1 | tr -d "\"' \r")
  [ -n "$CHAT_DATA_DIR" ] && export CHAT_DATA_DIR || unset CHAT_DATA_DIR
  exec 9>"$STATE/lock"
  flock -w 600 9 || die "another deploy is still running."

  local want actor token="" current previous new
  read -r want actor _ <<<"${SSH_ORIGINAL_COMMAND:-$*} - -"
  current=$(cat "$STATE/current" 2>/dev/null || true)
  previous=$(cat "$STATE/previous" 2>/dev/null || true)
  case "$want" in
    restart) new=$current ;;
    rollback) new=$previous ;;
    *) new=$want ;;
  esac
  [[ "$new" =~ ^[0-9a-f]{40}$ ]] || die "no such version. Give a full 40-letter commit, 'restart' or 'rollback'."

  # Only versions that are on the main branch may go live.
  git fetch -q origin main
  git merge-base --is-ancestor "$new" origin/main || die "$new is not on the main branch."
  if [ "$want" = "$new" ]; then
    git merge -q --ff-only "$new" || die "files on the server were changed by hand. Run 'git status' in $ROOT."
  fi

  if ! docker image inspect "${IMAGES[@]/%/:$new}" >/dev/null 2>&1; then
    # A throwaway login, so nothing is left behind and other logins are not touched.
    DOCKER_CONFIG=$(mktemp -d); export DOCKER_CONFIG
    trap 'rm -rf "$DOCKER_CONFIG"' EXIT
    [ -t 0 ] || IFS= read -r -t 10 token || true
    [ -z "$token" ] || docker login ghcr.io -u "$actor" --password-stdin <<<"$token" >/dev/null 2>&1 || die "could not sign in to the image store."
    dc "$new" pull -q
  fi

  if [ "$want" = "$new" ]; then
    echo "Backing up the database"
    local dump; dump="$BACKUPS/$(date +%F-%H%M%S)-deploy.dump"
    runuser -u postgres -- pg_dump -Fc eyelevel_web >"$dump" || { rm -f "$dump"; die "the database backup failed. Nothing was changed."; }
    ls -1t "$BACKUPS"/*-deploy.dump | tail -n +15 | xargs -r rm --
    # Fails before anything is switched, so the live website carries on.
    dc "$new" run --rm --no-deps -T api npx prisma migrate deploy </dev/null
  fi

  # The first time only: the old PM2 programs are using the same ports.
  stopped_pm2=()
  local app
  for app in "${PM2_APPS[@]}"; do
    if pm2_running "$app"; then pm2 stop "$app" >/dev/null; stopped_pm2+=("$app"); fi
  done

  echo "Starting $new"
  if start "$new"; then :; else
    if [ "$current" = "$new" ]; then die "it did not start. Look at: docker compose -p modern-eyelevel logs"; fi
    put_old_version_back "$new" "$current"
  fi

  if [ "$current" != "$new" ]; then
    echo "$current" >"$STATE/previous"
    echo "$new" >"$STATE/current"
  fi

  # Keep the last few versions for going back. Other projects' images are not touched.
  local image tag
  for image in "${IMAGES[@]}"; do
    docker image ls "$image" --format '{{.Tag}}' | tail -n +5 | while read -r tag; do
      [ "$tag" = "$new" ] || [ "$tag" = "$current" ] || docker image rm "$image:$tag" >/dev/null || true
    done
  done
  echo "LIVE: $new"
}

# Read the whole file before running it: the git update above can replace it.
main "$@"; exit
