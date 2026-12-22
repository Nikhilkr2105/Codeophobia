"""Async SQLAlchemy 2.0 database engine and session management scaffold.

Aligned with ``database.md`` and ADR 003.

TODO:
- Create async engine using ``asyncpg`` and configure pooling for PgBouncer compatibility.
- Define declarative ``Base`` class and ``get_db`` FastAPI dependency.
"""

from __future__ import annotations
