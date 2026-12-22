# Phase 0 Pre-Flight Architecture Audit Report

> Date: 2026-12-22
> Branch: `feature/v00`
> Scope: Resolution of `INC-01` through `INC-09` from [ARCHITECTURE_RECONCILIATION.md](../ARCHITECTURE_RECONCILIATION.md), technology compatibility review, naming/documentation consistency, CI/CD consolidation, and package-manager/environment hygiene.

---

## 1. Executive Summary

All nine documented architectural inconsistencies (`INC-01`–`INC-09`) have been investigated, resolved or formally documented with dated amendments, and verified using the tools available in this environment. The repository is now internally consistent and ready for **Phase 0 dependency installation** pending user approval.

No application features were implemented, no dependencies were installed, and no existing files were deleted.

---

## 2. Discrepancy Resolution Matrix (`INC-01`–`INC-09`)

| ID | Summary | Root Cause | Authoritative Source | Resolution / Action Taken | Status |
|---|---|---|---|---|---|
| **INC-01** | `STATUS.md` duplicates and contradicts `DEVELOPMENT_STATUS.md` | `STATUS.md` remained frozen from the initial docs-first snapshot ("All required directories and files in place"). | `DEVELOPMENT_STATUS.md` | Preserved `STATUS.md` as historical record; added header banner pointing to `DEVELOPMENT_STATUS.md` and corrected structure bullets to reflect scaffold-only / pre-install state. | ✅ Resolved |
| **INC-02** | Mixed brand/package/domain naming (`dev-ecosystem` / `dev_ecosystem` / `DEV-ECOSYSTEM` vs `codeophobia` / `codeophobia.dev`) | Legacy template name persisted across root manifest, docs, and CI DB config. | Repository name (`Codeophobia`), `@codeophobia/*` packages, `DEVELOPMENT_STATUS.md` | Updated `package.json` (`"name": "codeophobia"`), `.github/workflows/ci.yml` (`codeophobia_test`), `api.md`, `trd.md`, `security.md`, `contributing.md`, `architecture.md`, `architecture_summary.md`, and `packages/shared-types/README.md`. Left historical `DESIGN_INTELLIGENCE_AUDIT.md` untouched. Domain `codeophobia.dev` marked placeholder pending DNS/ownership verification. | ✅ Resolved |
| **INC-03** | `.gitignore` listed `pnpm-lockfile` and omitted `.env.*` / Python / Turbo / coverage ignores | Typo (`pnpm-lockfile` vs `pnpm-lock.yaml`) + incomplete monorepo ignore rules; duplicate `*.log`. | `pnpm` best practices + `scripts/setup.{sh,ps1}` | Replaced `pnpm-lockfile` with a comment preserving `pnpm-lock.yaml`; added `.env.*` + `!.env.example` + `!.env.local.example`, `.turbo/`, `coverage/`, `__pycache__/`, `*.py[cod]`, `.venv/`, `venv/`, `.pytest_cache/`, `.mypy_cache/`, `.ruff_cache/`; removed duplicate `*.log`. | ✅ Resolved |
| **INC-04** | Reference `docs/*.md` filenames vs root lowercase `.md` docs | Different naming convention between reference tree and existing repo root docs. | `AGENTS.md`, `CLAUDE.md`, `docs/README.md` | Kept single source of truth at repo root; verified `docs/README.md` maps all 8 names with zero duplicate files. | ✅ Resolved (Mapped) |
| **INC-05** | Outdated directory trees in `trd.md`, `architecture.md`, and `testing.md` | Docs reflected pre-reconciliation layout (`apps/api/routers/`, `apps/api/tests/`, `apps/web/pages/`, `stores/`). | Actual filesystem + reference architecture | Updated `trd.md` (frontend, routing, and backend trees), `architecture.md` (`src/app/`, `src/store/`, `src/features/`), `testing.md` (`apps/api/app/tests/`, `apps/web/tests/unit/`), and cleaned stale conflict note in `apps/api/app/tests/README.md`. | ✅ Resolved |
| **INC-06** | Earlier `DEVELOPMENT_STATUS.md` listed separate route groups `(learning)`, `(workspace)`, `(simulator)`, `(passport)` | Summary predated the reference architecture where those routes live inside `(dashboard)/`. | Actual `apps/web/src/app/(dashboard)/` layout | Verified `DEVELOPMENT_STATUS.md` and `trd.md` match actual `(marketing)`, `(auth)`, `(dashboard)` route groups and URLs. | ✅ Resolved |
| **INC-07** | Overlapping CI workflows (`ci.yml`, `frontend-ci.yml`, `backend-ci.yml`) | Unified `ci.yml` pre-existed with Node 18 and unused Python/Postgres setup; split workflows were added during reconciliation. | Path-filtered split workflows + preserved checks | Converted `ci.yml` to `workflow_dispatch` (manual full-stack CI), bumped Node to `'20'`, renamed DB to `codeophobia_test`, and wired Python checks into `ci.yml`. Added `postgres:15` service (`codeophobia_test` + `DATABASE_URL`) to `backend-ci.yml`. Retained `frontend-ci.yml` (Node 20, pnpm 9, path-filtered). Zero duplicate automatic runs; zero deleted workflows. | ✅ Resolved |
| **INC-08** | `apps/web/next.config.ts` requires Next.js 15+ while docs stated "Next.js 14+" | `next.config.ts` and async route params (`Promise<{ courseId: string }>`) are Next.js 15 features. | `apps/web/package.json` + `apps/web/next.config.ts` | Kept `next: ^15.0.0` paired with `react: ^18.3.1` (avoids unnecessary React 19 upgrade). Updated `architecture.md`, `trd.md`, and `DEVELOPMENT_STATUS.md` to Next.js 15+; added dated amendment note to `docs/decisions/002-nextjs-frontend.md` preserving original decision record. Added `apps/web/tailwind.config.ts` for Tailwind v3.4 compatibility. | ✅ Resolved |
| **INC-09** | `turbo.json` uses Turborepo v1 `"pipeline"` syntax | Matches `"turbo": "^1.0.0"` currently specified in root `package.json`. | Root `package.json` + `turbo.json` | Kept Turborepo v1 (`"turbo": "^1.0.0"` + `"pipeline"`) to avoid unnecessary major upgrade. Added `"typecheck"` task to `turbo.json` pipeline to match workspace scripts and `frontend-ci.yml`. Documented upgrade path (`pipeline` → `tasks`) if migrating to Turbo v2 later. | ✅ Resolved (Deferred v2) |

---

## 3. Technology Version & Compatibility Strategy

| Layer / Tool | Selected Target | Evidence / Source | Compatibility Notes |
|---|---|---|---|
| **Node.js** | `>=20.0.0` (LTS) | `package.json` `engines`, `frontend-ci.yml`, `ci.yml`, `Dockerfile.web` | Satisfies Next.js 15 (`>=18.18.0`), ESLint 9 (`>=18.18.0`), and pnpm 9 (`>=18.12`). |
| **pnpm** | `>=9.0.0` (`version: 9` in CI) | `package.json` `engines`/`devDependencies`, workflows | Commit `pnpm-lock.yaml` once generated; remove `|| pnpm install` fallback in `frontend-ci.yml` afterward. |
| **Turborepo** | `^1.0.0` (`pipeline` schema) | `package.json`, `turbo.json` | Internally consistent. Note: `https://turbo.build/schema.json` now serves v2 schema in some IDEs and may warn on `pipeline` until upgraded to v2. |
| **Next.js** | `^15.0.0` (App Router) | `apps/web/package.json`, `next.config.ts`, `learn/[courseId]/page.tsx` | Required for native `next.config.ts` and async `params` Promise API. |
| **React / React DOM** | `^18.3.1` | `apps/web/package.json` | Intentionally kept on React 18 (supported by Next.js 15.0.x; avoids premature React 19 breaking changes with UI/editor libraries). Verify exact peer deps during `pnpm install`. |
| **TypeScript** | `^5.6.0` (strict mode) | `apps/web/package.json`, `tsconfig.json` | Compatible with Next.js 15 and Tailwind v3 config types. |
| **ESLint** | `^9.0.0` (flat config) | `apps/web/package.json`, `apps/web/eslint.config.mjs` | Add TypeScript parser / `eslint-config-next` flat-config wiring during Phase 0 bootstrap. |
| **Tailwind CSS** | `^3.4.14` + `postcss ^8.4.47` + `autoprefixer ^10.4.20` | `apps/web/package.json`, `postcss.config.mjs`, `tailwind.config.ts` | Consistent Tailwind v3 pipeline (does not mix with v4 `@tailwindcss/postcss`). |
| **Python** | `>=3.11` | `apps/api/pyproject.toml`, `backend-ci.yml`, `ci.yml`, `Dockerfile.api` | Aligned across docs, CI, and container image. |
| **FastAPI / Pydantic / SQLAlchemy** | `fastapi>=0.110.0`, `pydantic>=2.6.0`, `pydantic-settings>=2.2.0`, `sqlalchemy[asyncio]>=2.0.29`, `asyncpg>=0.29.0`, `alembic>=1.13.0` | `apps/api/requirements.txt` | Compatible with Python 3.11+ async stack. |
| **PostgreSQL** | `15` (`postgres:15` / `postgres:15-alpine`) | `docker-compose.yml`, `ci.yml`, `backend-ci.yml` | Aligned across local Docker and CI. |
| **Docker** | `node:20-alpine`, `python:3.11-slim`, `postgres:15-alpine` | `infrastructure/docker/*` | Flag for Phase 7: `Dockerfile.web` runner stage should adopt Next.js `output: 'standalone'` or copy `node_modules` so `next start` works cleanly in production containers. |

---

## 4. Files Created & Modified

### Created
- `apps/web/tailwind.config.ts` — Tailwind CSS v3.4 config scaffold using tokens from `docs/design-system.md`.
- `docs/PHASE_0_PREFLIGHT_REPORT.md` — this report.

### Modified
- `.gitignore`
- `package.json`
- `turbo.json`
- `.github/workflows/ci.yml`
- `.github/workflows/backend-ci.yml`
- `.github/workflows/frontend-ci.yml`
- `STATUS.md`
- `DEVELOPMENT_STATUS.md`
- `api.md`
- `architecture.md`
- `architecture_summary.md`
- `contributing.md`
- `security.md`
- `testing.md`
- `trd.md`
- `docs/decisions/002-nextjs-frontend.md`
- `packages/shared-types/README.md`
- `apps/api/app/tests/README.md`

---

## 5. CI/CD Consolidation Summary

| Workflow | Trigger | Runtime | Checks |
|---|---|---|---|
| `.github/workflows/frontend-ci.yml` | Push/PR on `main`, `develop` (path-filtered: `apps/web/**`, `packages/**`, `pnpm-workspace.yaml`, `turbo.json`) | Node 20, pnpm 9 | `lint`, `typecheck`, `test`, `build` |
| `.github/workflows/backend-ci.yml` | Push/PR on `main`, `develop` (path-filtered: `apps/api/**`) | Python 3.11 + Postgres 15 (`codeophobia_test`) | `ruff check app`, `black --check app`, `mypy app`, `pytest` |
| `.github/workflows/ci.yml` | `workflow_dispatch` (manual only) | Node 20, pnpm 9, Python 3.11 + Postgres 15 (`codeophobia_test`) | Full-stack `lint`, `test` (web + api), `build` |

---

## 6. Validation Results

| Check | Command / Method | Result |
|---|---|---|
| **JSON configs & schemas (18 files)** | Node.js `v26.14.0` `JSON.parse` | ✅ PASS (0 failures; `codeophobia`, `engines`, and `turbo.json` keys verified) |
| **MJS config syntax** | `node --check apps/web/postcss.config.mjs`, `node --check apps/web/eslint.config.mjs` | ✅ PASS (exit 0) |
| **TS config syntax (`next.config.ts`, `tailwind.config.ts`)** | `node --check` | ⚠️ NOT SUPPORTED WITHOUT `tsc`/type-stripping (`SyntaxError` on `import type`; expected since `tsc` is not installed yet) |
| **YAML tab indentation check** | PowerShell `Select-String` across `.github/workflows/*.yml`, `docker-compose.yml`, `pnpm-workspace.yaml` | ✅ PASS (0 tabs found) |
| **Stale reference scan** | PowerShell `Select-String` excluding historical/audit docs | ✅ PASS (only historical line 10 in amended ADR-002 remains) |
| **Git safety check** | `git status --short` | ✅ PASS (0 deleted files; only targeted edits) |
| **`pnpm install` / `next build` / `tsc` / `turbo`** | `pnpm` | ⚠️ NOT RUN (`pnpm` not installed in this environment; dependency installation deferred per strict rules) |
| **Python syntax / `pytest` / `ruff` / `mypy` / `black`** | `python` | ⚠️ NOT RUN (`python.exe` inaccessible in this environment) |
| **Docker build / compose validation** | `docker` | ⚠️ NOT RUN (out of scope / not executed) |

---

## 7. Remaining Blockers & Pre-Phase-1 Advisories

1. **Tooling availability**: `pnpm` and `python.exe` are not accessible in the current sandbox shell; Phase 0 dependency installation will need to be run in an environment with Node 20+, pnpm 9+, and Python 3.11+.
2. **Auth/Crypto dependency review (Phase 1)**: `apps/api/requirements.txt` lists `passlib[argon2]` and `python-jose`. Evaluate `argon2-cffi` / `pwdlib` and `PyJWT` before implementing production auth (both packages have known maintenance caveats).
3. **Domain ownership**: `codeophobia.dev` (API URL, JWT issuer, JSON schema `$id`, and `security@codeophobia.dev`) is standardized as a placeholder — confirm actual DNS/email ownership before staging/production launch.
4. **Docker web runner stage (Phase 7)**: Update `infrastructure/docker/Dockerfile.web` to use Next.js `output: 'standalone'` (or copy `node_modules`) before production container deployment.
5. **ESLint 9 TypeScript rules (Phase 0)**: Add `@typescript-eslint` / `eslint-config-next` integration in `apps/web/eslint.config.mjs` once packages are installed.
6. **React 18 peer dependencies with Next.js 15**: Verify zero peer-dependency conflicts with `next@^15.0.0` + `react@^18.3.1` during `pnpm install` (and check `shadcn/ui` / `framer-motion` versions when added).
7. **Historical `DESIGN_INTELLIGENCE_AUDIT.md`**: Still references `/c/Projects/Codeophobia/DEV-ECOSYSTEM` (left untouched as historical audit artifact).

---

## 8. Recommended Next Implementation Steps (Upon Approval)

1. Run **Phase 0 Bootstrap**: Install dependencies (`pnpm install` → generate and commit `pnpm-lock.yaml`), remove `|| pnpm install` fallback in `frontend-ci.yml`, set up Python venv in `apps/api/.venv` and install `requirements.txt`.
2. Wire `eslint-config-next` / TypeScript ESLint rules and run `pnpm --filter web typecheck`, `lint`, and `build`.
3. Run `ruff check app`, `black --check app`, `mypy app`, and `pytest` inside `apps/api`.
4. Copy `.env.example` templates to local `.env` / `.env.local` (never committed).
5. Proceed to **Phase 1 Backend Core** (Alembic init, async database setup, auth + core models) only after Phase 0 checks pass.
