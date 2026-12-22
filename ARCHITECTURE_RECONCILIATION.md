# ARCHITECTURE_RECONCILIATION.md

> Generated as part of the Codeophobia Architecture Completion & Reconciliation task (Phase 2).
> Baseline repository state inspected recursively (excluding `.git`, `node_modules`, `.next`, `__pycache__`, `.venv`, `.turbo`, `.pytest_cache`, `venv`, `env`, `dist`, `build`).
> Baseline totals: **25 directories**, **40 files** (**65 items total**).

---

## Status Categories

| Category | Meaning |
|---|---|
| `PRESENT` | Directory or file already exists at the expected path and is preserved as-is |
| `MISSING` | Required by the reference architecture and absent from the repository; to be created |
| `NEEDS RELOCATION` | File exists in a different directory than the reference architecture |
| `NEEDS RENAMING` | File serves the intended purpose under a different filename or casing |
| `DUPLICATE` | Overlapping or potentially redundant file detected |
| `REQUIRES REVIEW` | Configuration/documentation discrepancy requiring team/architect decision |

---

## 1. Root-Level Files & Configuration

| Reference Path | Actual Path | Status | Proposed Action |
|---|---|---|---|
| `.gitignore` | `.gitignore` | `PRESENT` | Preserve. Note line 3 (`pnpm-lockfile`) should be reviewed against `pnpm-lock.yaml` (see Section 9). |
| `.editorconfig` | — | `MISSING` | Create standard `.editorconfig` aligned with `coding-standards.md`. |
| `.env.example` | — | `MISSING` | Create root `.env.example` documenting environment variables across web, api, db, and AI layers. |
| `package.json` | `package.json` | `PRESENT` | Preserve. Note `"name": "dev-ecosystem"` differs from repository name `codeophobia` (`REQUIRES REVIEW`). |
| `pnpm-workspace.yaml` | `pnpm-workspace.yaml` | `PRESENT` | Preserve (`apps/*`, `packages/*`). |
| `turbo.json` | `turbo.json` | `PRESENT` | Preserve. Uses Turborepo v1 `"pipeline"` syntax (`REQUIRES REVIEW` if upgraded to Turbo v2). |
| `README.md` | `README.md` | `PRESENT` | Preserve existing README. |
| `LICENSE` | — | `MISSING` | Create `LICENSE` placeholder (MIT template marked TODO for legal/founder confirmation). |

### Existing Extra Root Files (Preserved)
All authoritative documentation and agent collaboration files exist at root level:
- `AGENTS.md`, `CLAUDE.md`, `ARRIVAL.md`, `STATUS.md`, `DEVELOPMENT_STATUS.md`, `DESIGN_INTELLIGENCE_AUDIT.md`, `changelog.md`
- `prd.md`, `trd.md`, `design.md`, `architecture.md`, `architecture_summary.md`, `api.md`, `database.md`, `roadmap.md`, `features.md`, `coding-standards.md`, `security.md`, `testing.md`, `deployment.md`, `contributing.md`

---

## 2. Documentation Directory (`docs/`)

To obey the rule **no duplicate documentation with slightly different filenames**, reference `docs/*.md` files are **mapped** to existing authoritative root documentation rather than duplicated.

| Reference Path | Existing Authoritative File | Status | Proposed Action |
|---|---|---|---|
| `docs/PRODUCT_VISION.md` | `prd.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `prd.md` at root; document mapping in `docs/README.md`. |
| `docs/REQUIREMENTS.md` | `prd.md`, `trd.md`, `features.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain existing root docs; document mapping in `docs/README.md`. |
| `docs/ARCHITECTURE.md` | `architecture.md`, `architecture_summary.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain existing root docs; document mapping in `docs/README.md`. |
| `docs/DATABASE_DESIGN.md` | `database.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `database.md` at root; document mapping in `docs/README.md`. |
| `docs/API_DOCUMENTATION.md` | `api.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `api.md` at root; document mapping in `docs/README.md`. |
| `docs/ROADMAP.md` | `roadmap.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `roadmap.md` at root; document mapping in `docs/README.md`. |
| `docs/SECURITY.md` | `security.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `security.md` at root; document mapping in `docs/README.md`. |
| `docs/CONTRIBUTING.md` | `contributing.md` | `NEEDS RELOCATION` / `NEEDS RENAMING` (Mapped) | Retain `contributing.md` at root; document mapping in `docs/README.md`. |

### Existing `docs/` Files (Preserved)
- `docs/component-library.md` — `PRESENT`
- `docs/design-system.md` — `PRESENT`
- `docs/motion-system.md` — `PRESENT`
- `docs/visual-quality-checklist.md` — `PRESENT`
- `docs/decisions/001-modular-monolith-vs-microservices.md` through `009-developer-passport-verification.md` — `PRESENT`

---

## 3. GitHub Configuration (`.github/`)

| Reference Path | Actual Path | Status | Proposed Action |
|---|---|---|---|
| `.github/` | `.github/` | `PRESENT` | Preserve. |
| `.github/ISSUE_TEMPLATE/` | `.github/ISSUE_TEMPLATE/` | `PRESENT` | Preserve (currently empty; extra to reference). |
| `.github/workflows/` | `.github/workflows/` | `PRESENT` | Preserve. |
| — | `.github/workflows/ci.yml` | `PRESENT` / `REQUIRES REVIEW` | Preserve existing unified CI workflow; review whether to keep or retire once split workflows are finalized. |
| `.github/workflows/frontend-ci.yml` | — | `MISSING` | Create split frontend CI workflow scaffold with comment referencing existing `ci.yml`. |
| `.github/workflows/backend-ci.yml` | — | `MISSING` | Create split backend CI workflow scaffold with comment referencing existing `ci.yml`. |

---

## 4. Frontend Application (`apps/web/`)

`apps/web/` exists but is **completely empty** in the baseline repository.

| Reference Path | Status | Proposed Action |
|---|---|---|
| `apps/web/` | `PRESENT` | Preserve directory. |
| `apps/web/public/{images,icons,illustrations,fonts}/` | `MISSING` | Create directories with concise `README.md` or `.gitkeep`. |
| `apps/web/src/app/(marketing)/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(marketing)/about/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(marketing)/pricing/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(auth)/login/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(auth)/signup/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(auth)/onboarding/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/layout.tsx` | `MISSING` | Create layout scaffold. |
| `apps/web/src/app/(dashboard)/dashboard/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/roadmap/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/learn/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/learn/[courseId]/page.tsx` | `MISSING` | Create dynamic route scaffold. |
| `apps/web/src/app/(dashboard)/workspace/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/ai-mentor/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/simulator/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/achievements/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/passport/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/(dashboard)/profile/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/admin/page.tsx` | `MISSING` | Create route scaffold. |
| `apps/web/src/app/api/health/route.ts` | `MISSING` | Create Next.js health endpoint scaffold. |
| `apps/web/src/app/layout.tsx` | `MISSING` | Create root layout scaffold. |
| `apps/web/src/app/globals.css` | `MISSING` | Create global stylesheet scaffold. |
| `apps/web/src/app/not-found.tsx` | `MISSING` | Create 404 boundary scaffold. |
| `apps/web/src/app/error.tsx` | `MISSING` | Create error boundary scaffold. |
| `apps/web/src/components/{ui,layout,dashboard,roadmap,learning,workspace,mentor,simulator,passport}/` | `MISSING` | Create directories with `README.md` documenting each domain boundary. |
| `apps/web/src/features/{auth,onboarding,roadmaps,courses,assessments,ai-mentor,code-editor,gamification,simulator,developer-passport}/` | `MISSING` | Create directories with `index.ts` module boundary scaffolds. |
| `apps/web/src/{hooks,lib,services,store,types,config}/` | `MISSING` | Create directories with `index.ts` module scaffolds. |
| `apps/web/tests/{unit,e2e}/` | `MISSING` | Create test directories with `README.md` scaffolding. |
| `apps/web/.env.example` | `MISSING` | Create frontend environment variable template. |
| `apps/web/next.config.ts` | `MISSING` | Create valid Next.js TypeScript config. |
| `apps/web/tsconfig.json` | `MISSING` | Create valid strict-mode TypeScript config. |
| `apps/web/postcss.config.mjs` | `MISSING` | Create valid PostCSS config. |
| `apps/web/eslint.config.mjs` | `MISSING` | Create valid ESLint flat config. |
| `apps/web/package.json` | `MISSING` | Create workspace `web` package manifest matching root scripts (`pnpm --filter web`). |

---

## 5. Backend Application (`apps/api/`)

`apps/api/` exists but is **completely empty** in the baseline repository.

| Reference Path | Status | Proposed Action |
|---|---|---|
| `apps/api/` | `PRESENT` | Preserve directory. |
| `apps/api/app/main.py` | `MISSING` | Create FastAPI app entrypoint scaffold (no feature logic). |
| `apps/api/app/core/{config,security,logging,database}.py` | `MISSING` | Create core infrastructure module scaffolds. |
| `apps/api/app/api/router.py` | `MISSING` | Create API v1 aggregator router scaffold. |
| `apps/api/app/api/v1/{auth,users,onboarding,roadmaps,courses,lessons,assessments,mentor,workspace,simulator,gamification,passport}.py` | `MISSING` | Create empty domain `APIRouter` module scaffolds with TODO markers. |
| `apps/api/app/models/{user,course,lesson,roadmap,assessment,progress,achievement,project}.py` | `MISSING` | Create SQLAlchemy model module scaffolds with docstrings referencing `database.md`. |
| `apps/api/app/schemas/{user,course,roadmap,assessment,mentor,progress}.py` | `MISSING` | Create Pydantic schema module scaffolds. |
| `apps/api/app/services/{auth_service,roadmap_service,learning_service,assessment_service,progress_service,passport_service}.py` | `MISSING` | Create service layer module scaffolds. |
| `apps/api/app/modules/adaptive_learning/{engine,skill_graph,recommendations}.py` | `MISSING` | Create adaptive learning module scaffolds. |
| `apps/api/app/modules/ai_mentor/{mentor,prompts,hint_engine,code_review}.py` | `MISSING` | Create AI mentor module scaffolds. |
| `apps/api/app/modules/simulator/{mission_engine,bug_tracker,evaluation}.py` | `MISSING` | Create simulator module scaffolds. |
| `apps/api/app/modules/gamification/{xp_engine,badges,levels}.py` | `MISSING` | Create gamification module scaffolds. |
| `apps/api/app/repositories/` | `MISSING` | Create package with `__init__.py` and `README.md`. |
| `apps/api/app/integrations/{llm,supabase,youtube}/` | `MISSING` | Create packages with `__init__.py` and `README.md`. |
| `apps/api/app/utils/` | `MISSING` | Create package with `__init__.py` and `README.md`. |
| `apps/api/app/tests/` | `MISSING` | Create test package with `__init__.py`, `conftest.py`, and `README.md`. |
| `apps/api/migrations/` | `MISSING` | Create directory with `README.md` describing planned Alembic setup. |
| `apps/api/requirements.txt` | `MISSING` | Create dependency list matching `trd.md` / `DEVELOPMENT_STATUS.md`. |
| `apps/api/pyproject.toml` | `MISSING` | Create Python project metadata, ruff/black/mypy/pytest configuration. |
| `apps/api/.env.example` | `MISSING` | Create backend environment variable template. |

---

## 6. Shared Packages (`packages/`)

| Reference Path | Actual Path | Status | Proposed Action |
|---|---|---|---|
| `packages/shared-types/` | `packages/shared-types/` | `PRESENT` (empty) | Populate with `package.json`, `tsconfig.json`, `src/index.ts`, `README.md`. |
| `packages/ui/` | `packages/ui/` | `PRESENT` (empty) | Populate with `package.json`, `tsconfig.json`, `src/index.ts`, `README.md`. |
| `packages/config/` | `packages/config/` | `PRESENT` (empty) | Populate with `package.json`, `tsconfig.json`, `src/index.ts`, `README.md`. |
| `packages/validation/` | `packages/validation/` | `PRESENT` (empty) | Populate with `package.json`, `tsconfig.json`, `src/index.ts`, `README.md`. |

---

## 7. Content Directories (`content/`)

| Reference Path | Actual Path | Status | Proposed Action |
|---|---|---|---|
| `content/academies/` | `content/academies/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |
| `content/courses/` | `content/courses/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |
| `content/roadmaps/` | `content/roadmaps/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |
| `content/quizzes/` | `content/quizzes/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |
| `content/coding-challenges/` | `content/coding-challenges/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |
| `content/simulator-missions/` | `content/simulator-missions/` | `PRESENT` (empty) | Add `README.md` and `schema.json`. |

---

## 8. Infrastructure & Scripts (`infrastructure/`, `scripts/`)

| Reference Path | Actual Path | Status | Proposed Action |
|---|---|---|---|
| `infrastructure/docker/` | `infrastructure/docker/` | `PRESENT` (empty) | Add `Dockerfile.web`, `Dockerfile.api`, `docker-compose.yml` scaffolds. |
| `infrastructure/database/schema/` | — | `MISSING` | Create directory with `README.md`. |
| `infrastructure/database/seeds/` | — | `MISSING` | Create directory with `README.md`. |
| `infrastructure/deployment/` | `infrastructure/deployment/` | `PRESENT` (empty) | Add `README.md`. |
| `scripts/` | `scripts/` | `PRESENT` (empty) | Add `setup.sh`, `setup.ps1`, `dev.sh`, `seed_database.py` scaffolds. |

---

## 9. Architectural Inconsistencies & Items Requiring Review

| ID | Category | Details | Recommended Resolution |
|---|---|---|---|
| INC-01 | `DUPLICATE` / `REQUIRES REVIEW` | Both `STATUS.md` and `DEVELOPMENT_STATUS.md` exist at root level. `STATUS.md` claims "Complete modular monorepo structure created / All required directories and files in place", which contradicts `DEVELOPMENT_STATUS.md` and the actual empty folders. | Reconcile or archive `STATUS.md` after architecture completion; keep `DEVELOPMENT_STATUS.md` updated. |
| INC-02 | `REQUIRES REVIEW` | `package.json` uses `"name": "dev-ecosystem"` while the repository and `DEVELOPMENT_STATUS.md` use `Codeophobia`. `api.md` / `trd.md` / `security.md` also reference `dev-ecosystem.com`. | Decide canonical package scope (`@codeophobia/*` vs `@dev-ecosystem/*`) and domain name before Phase 1. |
| INC-03 | `REQUIRES REVIEW` | `.gitignore` lists `pnpm-lockfile` instead of `pnpm-lock.yaml` (and note: lockfiles are usually committed for apps/monorepos). | Verify pnpm lockfile policy in a follow-up PR. |
| INC-04 | `REQUIRES REVIEW` | `docs/*.md` filenames in the reference architecture map to root-level lowercase `.md` files (`prd.md`, `architecture.md`, etc.). | Keep single source of truth at root to avoid drift; `docs/README.md` indexes the mapping. |
| INC-05 | `REQUIRES REVIEW` | `trd.md` and `testing.md` describe slightly different backend/frontend layouts (`apps/api/routers/`, `apps/api/tests/`, `apps/web/pages/`) compared to the reference architecture (`apps/api/app/api/v1/`, `apps/api/app/tests/`, `apps/web/src/app/`). | Create an ADR or update `trd.md` / `testing.md` to match the reference architecture. |
| INC-06 | `REQUIRES REVIEW` | `DEVELOPMENT_STATUS.md` lists Next.js Route Groups `(auth)`, `(dashboard)`, `(learning)`, `(workspace)`, `(simulator)`, `(passport)`, whereas the reference groups learning/workspace/simulator/passport under `(dashboard)/`. | Follow reference architecture; update `DEVELOPMENT_STATUS.md` accordingly. |
| INC-07 | `REQUIRES REVIEW` | `.github/workflows/ci.yml` already exists as a unified workflow alongside the newly requested `frontend-ci.yml` and `backend-ci.yml`. | Review and consolidate to avoid duplicate CI runs on PRs. |
| INC-08 | `REQUIRES REVIEW` | `apps/web/next.config.ts` requires Next.js 15+ for native `.ts` config support (`trd.md` says "Next.js 14+"). `eslint.config.mjs` targets ESLint 9 flat config. | Confirm Next.js 15+ and ESLint 9+ when installing dependencies. |
| INC-09 | `REQUIRES REVIEW` | `turbo.json` uses Turborepo v1 `"pipeline"` key with `"turbo": "^1.0.0"` in `package.json`. | Keep as-is; update to `"tasks"` only if upgrading to Turborepo v2. |
