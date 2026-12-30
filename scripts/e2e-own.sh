#!/bin/bash
# OURS, not upstream's: the browser smoke test (next-app/e2e-own) against this deployment's own
# configuration (Gromadnie, Polish), on a throwaway database that is dropped afterwards.
#
#   scripts/e2e-own.sh          run the test
#   scripts/e2e-own.sh --serve  only start the two servers and wait (for writing the test)
#   scripts/e2e-own.sh --demo   the same, with the Polish demo people (backend/tools/seed-local/data.pl.ts)
#                               in a database of its own, filled anew each time so dates are fresh
#
# Needs: `docker compose up -d`, backend/.env, ports 3000 and 4000 free.
# It rebuilds next-app/.next, so stop your dev server first.
set -eu
ROOT=$(cd "$(dirname "$0")/.." && pwd)
DB=theta_smoke SEED=main.ts
if [ "${1:-}" = "--demo" ]; then DB=theta_demo SEED=main.pl.ts; fi
LOGS=$(mktemp -d)

if lsof -nP -iTCP:3000 -iTCP:4000 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Ports 3000 and 4000 must be free: stop your dev servers first." >&2
  exit 1
fi

export DATABASE_URL=postgres://theta_app:theta_app@127.0.0.1:5433/$DB
export DATABASE_ADMIN_URL=postgres://theta:theta@127.0.0.1:5433/$DB
export THETA_BRAND_NAME=Gromadnie NEXT_PUBLIC_THETA_BRAND_NAME=Gromadnie
export THETA_DEFAULT_LOCALE=pl NEXT_PUBLIC_THETA_DEFAULT_LOCALE=pl
export RATE_LIMIT_ENABLED=0

BACKEND= WEB=
cleanup() {
  status=$?
  # shellcheck disable=SC2086
  kill $BACKEND $WEB 2>/dev/null || true
  wait 2>/dev/null || true
  docker exec theta-postgres dropdb -U theta --if-exists --force $DB >/dev/null
  [ $status -eq 0 ] || echo "Server logs: $LOGS" >&2
}
trap cleanup EXIT

docker exec theta-postgres dropdb -U theta --if-exists --force $DB >/dev/null 2>&1
docker exec theta-postgres createdb -U theta $DB

cd "$ROOT/backend"
node --env-file-if-exists=.env --experimental-strip-types src/db/migrate.ts >"$LOGS/migrate.log" 2>&1
node --env-file-if-exists=.env --experimental-strip-types tools/seed-local/$SEED >"$LOGS/seed.log" 2>&1
node --env-file-if-exists=.env --experimental-strip-types src/index.ts >"$LOGS/backend.log" 2>&1 &
BACKEND=$!

cd "$ROOT/next-app"
echo "Building the web app..."
corepack pnpm build >"$LOGS/build.log" 2>&1
node_modules/.bin/next start >"$LOGS/web.log" 2>&1 &
WEB=$!
for _ in $(seq 1 60); do
  curl -sf -o /dev/null http://localhost:3000/api/v1/me && break
  sleep 2
done

if [ "${1:-}" = "--serve" ]; then
  echo "Ready on http://localhost:3000"
  wait
elif [ "${1:-}" = "--demo" ]; then
  echo "Demo: http://localhost:3000  (Ctrl+C stops it)"
  echo "Log in as halina@gromadnie.test (chair) or tomek@gromadnie.test, password gromadnie-demo-1234"
  wait
else
  node_modules/.bin/playwright test --config=playwright.own.config.ts
fi
