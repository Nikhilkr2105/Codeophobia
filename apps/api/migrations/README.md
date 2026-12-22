# Database Migrations (Alembic)

Alembic migration environment for the Codeophobia PostgreSQL schema documented in [database.md](../../../database.md).

## TODO
- Run `alembic init -t async migrations` during Phase 1 backend bootstrap.
- Ensure every migration implements both `upgrade()` and `downgrade()` functions.
