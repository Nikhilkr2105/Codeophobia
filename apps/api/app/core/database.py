"""Async SQLAlchemy 2.0 database engine and session management.

Aligned with ``database.md`` and ADR 003.

Provides:
- Async engine using ``asyncpg`` with pooling for PgBouncer compatibility
- Declarative ``Base`` class for all ORM models
- ``get_db`` FastAPI dependency for request-scoped sessions
- Context manager for session scoping
"""

from __future__ import annotations

import contextlib

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

from app.core.config import settings


class Base(DeclarativeBase):
    """Declarative base class for all async SQLAlchemy 2.0 models.

    All ORM models should inherit from this class.
    Provides automatic ``created_at`` and ``updated_at`` timestamp columns
    on each model via mixins if needed.
    """

    pass


# Async engine configuration
# Format: postgresql+asyncpg://user:password@host:port/database
_engine: AsyncEngine | None = None
_session_maker: async_sessionmaker[AsyncSession] | None = None


def init_db_engine() -> async_engine:
    """Initialize the async database engine.

    Creates the ``AsyncEngine`` with pooling settings optimized for
    PgBouncer compatibility. Should be called once at application startup.

    Returns:
        The configured ``AsyncEngine`` instance
    """
    global _engine, _session_maker

    if _engine is not None:
        return _engine

    # Build engine from DATABASE_URL
    database_url = settings.database_url

    # Ensure we're using asyncpg driver
    if not database_url.startswith("postgresql+asyncpg://"):
        if database_url.startswith("postgresql://"):
            database_url = database_url.replace(
                "postgresql://", "postgresql+asyncpg://", 1
            )
        else:
            database_url = f"postgresql+asyncpg://{database_url}"

    _engine = create_async_engine(
        database_url,
        echo=settings.app_env == "development",
        future=True,
        pool_size=settings.db_pool_size
        if hasattr(settings, "db_pool_size")
        else 5,
        max_overflow=settings.db_max_overflow
        if hasattr(settings, "db_max_overflow")
        else 10,
        pool_timeout=settings.db_pool_timeout
        if hasattr(settings, "db_pool_timeout")
        else 30,
        pool_recycle=3600,
    )

    # Create session maker
    _session_maker = async_sessionmaker(
        bind=_engine,
        class_=AsyncSession,
        expire_on_commit=False,
        autoflush=True,
        autocommit=False,
    )

    return _engine


@contextlib.asynccontextmanager
async def get_db() -> AsyncSession:
    """FastAPI dependency providing a request-scoped async session.

    Yields an ``AsyncSession`` that is automatically closed when the
    generator exits, even if an exception occurs.

    Yields:
        AsyncSession instance for database operations
    """
    if _session_maker is None:
        init_db_engine()

    session = _session_maker()
    try:
        yield session
        await session.commit()
    except Exception:
        await session.rollback()
        raise
    finally:
        await session.close()


async def close_db_engine() -> None:
    """Close the async database engine.

    Should be called once at application shutdown.
    Disposes of all connection pools.
    """
    if _engine is not None:
        await _engine.dispose()
        _engine = None
        _session_maker = None