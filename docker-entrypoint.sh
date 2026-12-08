#!/bin/sh
# Runs before the container's command. Each step is opt-in and safe to repeat.
#
# - On Render, BETTER_AUTH_URL defaults to the service's own address (RENDER_EXTERNAL_URL).
# - With DATABASE_APP_PASSWORD and no DATABASE_APP_URL, creates the runtime role (aalim_app)
#   with that password and connects the app as it. For hosts that give you one database user.
# - With MIGRATE_ON_START=1, applies pending database migrations (Prisma takes a lock).
# - With SEED_ON_START=1, loads the built-in competency framework if it isn't there yet.
set -e

truthy() {
  case "${1:-}" in
    1 | true | on | yes) return 0 ;;
    *) return 1 ;;
  esac
}

if [ -z "${BETTER_AUTH_URL:-}" ] && [ -n "${RENDER_EXTERNAL_URL:-}" ]; then
  export BETTER_AUTH_URL="$RENDER_EXTERNAL_URL"
fi

managed_role=""
if [ -z "${DATABASE_APP_URL:-}" ] && [ -n "${DATABASE_APP_PASSWORD:-}" ]; then
  app_url="$(node scripts/db-bootstrap.mjs app-url)"
  if [ -n "$app_url" ]; then
    export DATABASE_APP_URL="$app_url"
    managed_role=1
  fi
fi
unset DATABASE_APP_PASSWORD

if truthy "${MIGRATE_ON_START:-}"; then
  echo "[aalim] applying database migrations"
  node_modules/.bin/prisma migrate deploy
fi

if [ -n "$managed_role" ]; then
  node scripts/db-bootstrap.mjs grants
fi

if truthy "${SEED_ON_START:-}" && node scripts/db-bootstrap.mjs needs-seed; then
  echo "[aalim] loading the built-in competency framework"
  npm run --silent db:seed
fi

exec "$@"
