#!/usr/bin/env bash
# Codeophobia local environment bootstrap script (POSIX shells)
# TODO: Expand once dependencies and Alembic migrations are finalized.

set -euo pipefail

echo "==> Checking prerequisites..."
command -v node >/dev/null 2>&1 || { echo "Node.js is required"; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "pnpm is required"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "Python 3.11+ is required"; exit 1; }

echo "==> Copying environment templates if missing..."
[ -f .env ] || cp .env.example .env
[ -f apps/web/.env.local ] || cp apps/web/.env.example apps/web/.env.local
[ -f apps/api/.env ] || cp apps/api/.env.example apps/api/.env

echo "==> Installing Node workspace dependencies..."
pnpm install

echo "==> Setting up Python virtual environment for apps/api..."
python3 -m venv apps/api/.venv
# shellcheck source=/dev/null
source apps/api/.venv/bin/activate
pip install --upgrade pip
pip install -r apps/api/requirements.txt

echo "==> Setup complete. Review .env files before starting dev servers."
