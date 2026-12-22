#!/usr/bin/env bash
# Codeophobia local development runner (POSIX shells)
# TODO: Add docker compose startup check and log prefixing.

set -euo pipefail

echo "==> Starting frontend (apps/web) and backend (apps/api) dev servers..."
pnpm --filter web dev &
WEB_PID=$!

(
  cd apps/api
  if [ -d ".venv" ]; then
    # shellcheck source=/dev/null
    source .venv/bin/activate
  fi
  uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
) &
API_PID=$!

trap 'kill "$WEB_PID" "$API_PID" 2>/dev/null || true' EXIT INT TERM
wait
