# Deployment Infrastructure

Holds deployment manifests, platform configuration, and runbooks aligned with [deployment.md](../../deployment.md).

## Planned Targets
- **Frontend (`apps/web`)**: Vercel
- **Backend (`apps/api`)**: Railway / Fly.io / Render
- **Database**: Supabase (managed PostgreSQL)

## TODO
- Add platform manifests (`vercel.json`, `fly.toml`, or `render.yaml`) during Phase 7 deployment setup.
- Add backup/restore and rollback runbooks.
