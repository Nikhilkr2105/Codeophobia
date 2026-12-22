# Codeophobia local environment bootstrap script (Windows PowerShell)
# TODO: Expand once dependencies and Alembic migrations are finalized.

$ErrorActionPreference = "Stop"

Write-Host "==> Checking prerequisites..."
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js is required" }
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { throw "pnpm is required" }
if (-not (Get-Command python -ErrorAction SilentlyContinue)) { throw "Python 3.11+ is required" }

Write-Host "==> Copying environment templates if missing..."
if (-not (Test-Path ".env")) { Copy-Item ".env.example" ".env" }
if (-not (Test-Path "apps/web/.env.local")) { Copy-Item "apps/web/.env.example" "apps/web/.env.local" }
if (-not (Test-Path "apps/api/.env")) { Copy-Item "apps/api/.env.example" "apps/api/.env" }

Write-Host "==> Installing Node workspace dependencies..."
pnpm install

Write-Host "==> Setting up Python virtual environment for apps/api..."
python -m venv apps/api/.venv
& "apps/api/.venv/Scripts/python.exe" -m pip install --upgrade pip
& "apps/api/.venv/Scripts/python.exe" -m pip install -r apps/api/requirements.txt

Write-Host "==> Setup complete. Review .env files before starting dev servers."
