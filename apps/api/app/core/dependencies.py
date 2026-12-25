"""FastAPI dependency providers for authentication and authorization.

Provides ``get_auth_service`` and ``get_current_user`` dependencies used by
the auth and onboarding routers. ``get_current_user`` extracts the JWT from
the ``Authorization`` header, decodes it, and returns the authenticated
learner's profile from the database.
"""

from __future__ import annotations

from app.core.security import get_current_user
from app.services.auth_service import AuthService


async def get_auth_service() -> AuthService:
    """Return an AuthService instance for dependency injection."""
    return AuthService()
