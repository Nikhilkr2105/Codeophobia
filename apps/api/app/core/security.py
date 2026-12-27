"""Security primitives (JWT, Argon2id hashing, RBAC guards).

Aligned with ``security.md`` and ADR 005.
"""

from __future__ import annotations

import secrets
import time
from datetime import datetime, timedelta, timezone

from fastapi import Request, Header, HTTPException, status
from jose import ExpiredSignatureError, jwt as jose_jwt
from jose.exceptions import JWTClaimsError
from pydantic import BaseModel, Field
from sqlalchemy import select

from app.core.config import settings
from app.models.user import Learner


def verify_csrf_token(
    request: Request,
    csrf_token: str | None = Header(None, alias="X-CSRF-Token"),
) -> bool:
    """Verify CSRF token from request header against cookie-stored token.

    Compares the CSRF token submitted in a form/header with the one
    stored in the HttpOnly cookie set during login. This prevents
    cross-site request forgery attacks on state-changing endpoints.

    Args:
        request: FastAPI Request object to extract cookies from
        csrf_token: CSRF token from X-CSRF-Token header (optional, also
            checked from form data)

    Returns:
        True if CSRF token is valid, raises HTTPException otherwise

    Raises:
        HTTPException: If CSRF token is missing or invalid
    """
    # Get the cookie-stored CSRF token
    stored_csrf = request.cookies.get("csrf_token")

    if not stored_csrf:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="CSRF token missing",
        )

    if not csrf_token:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="CSRF token not provided",
        )

    # Compare tokens using constant-time comparison
    if secrets.compare_digest(str(csrf_token), str(stored_csrf)):
        return True

    from fastapi import HTTPException

    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Invalid CSRF token",
    )


class Argon2idHasher:
    """Password hashing and verification using Argon2id via passlib."""

    @staticmethod
    def hash_password(password: str) -> str:
        """Hash a password using Argon2id.

        Args:
            password: Plaintext password to hash

        Returns:
            Argon2id hash string
        """
        from passlib.hash import argon2

        return argon2.using(
            memory_cost=64 * 1024,  # 64MB
            time_cost=2,
            parallelism=2,
        ).hash(password)

    @staticmethod
    def verify_password(password: str, hashed: str) -> bool:
        """Verify a password against an Argon2id hash.

        Args:
            password: Plaintext password to verify
            hashed: Argon2id hash string to verify against

        Returns:
            True if password matches, False otherwise
        """
        from passlib.hash import argon2

        try:
            return argon2.using(
                memory_cost=64 * 1024,
                time_cost=2,
                parallelism=2,
            ).verify(password, hashed)
        except Exception:
            return False


class JWTManager:
    """JWT token creation and verification."""

    @staticmethod
    def create_access_token(subject: str | int, expires_delta: timedelta | None = None) -> str:
        """Create a JWT access token.

        Args:
            subject: Token subject (typically user ID or email)
            expires_delta: Token expiration time delta

        Returns:
            Encoded JWT string
        """
        if expires_delta is None:
            expires_delta = timedelta(minutes=settings.access_token_expire_minutes)

        expire = datetime.now(timezone.utc) + expires_delta
        to_encode = {
            "exp": expire,
            "iat": datetime.now(timezone.utc),
            "jti": secrets.token_hex(16),
            "sub": str(subject),
            "type": "access",
        }
        encoded = jose_jwt.encode(
            to_encode,
            settings.secret_key,
            algorithm=settings.algorithm,
        )
        return encoded

    @staticmethod
    def create_refresh_token(subject: str | int, expires_delta: timedelta | None = None) -> str:
        """Create a JWT refresh token.

        Args:
            subject: Token subject (typically user ID or email)
            expires_delta: Token expiration time delta

        Returns:
            Encoded JWT string
        """
        if expires_delta is None:
            expires_delta = timedelta(days=settings.refresh_token_expire_days)

        expire = datetime.now(timezone.utc) + expires_delta
        to_encode = {
            "exp": expire,
            "iat": datetime.now(timezone.utc),
            "jti": secrets.token_hex(16),
            "sub": str(subject),
            "type": "refresh",
        }
        encoded = jose_jwt.encode(
            to_encode,
            settings.secret_key,
            algorithm=settings.algorithm,
        )
        return encoded

    @staticmethod
    def decode_token(token: str) -> dict:
        """Decode and verify a JWT token.

        Args:
            token: JWT token string

        Returns:
            Decoded token payload

        Raises:
            ValueError: If token is invalid or expired
        """
        try:
            payload = jose_jwt.decode(
                token,
                settings.secret_key,
                algorithms=[settings.algorithm],
            )
            return payload
        except ExpiredSignatureError:
            raise ValueError("Token has expired")
        except JWTClaimsError:
            raise ValueError("Invalid token claims")
        except Exception as e:
            raise ValueError(f"Invalid token: {str(e)}")


class LoginAttemptTracker:
    """Track login attempts for brute force protection."""

    def __init__(self):
        self._attempts: dict[str, list[float]] = {}
        self._lockouts: dict[str, float] = {}

    def record_attempt(self, identifier: str) -> None:
        """Record a login attempt timestamp.

        Args:
            identifier: User email or IP address
        """
        now = time.time()
        if identifier not in self._attempts:
            self._attempts[identifier] = []
        self._attempts[identifier].append(now)

        # Remove attempts older than lockout duration
        cutoff = now - settings.lockout_duration_minutes * 60
        self._attempts[identifier] = [
            t for t in self._attempts[identifier] if t > cutoff
        ]

    def is_locked_out(self, identifier: str) -> bool:
        """Check if an identifier is currently locked out.

        Args:
            identifier: User email or IP address

        Returns:
            True if locked out, False otherwise
        """
        now = time.time()
        # Check if lockout is active
        if identifier in self._lockouts:
            lockout_until = self._lockouts[identifier]
            if now < lockout_until:
                return True
            else:
                # Lockout expired, remove it
                del self._lockouts[identifier]

        # Check if too many attempts
        attempts = self._attempts.get(identifier, [])
        if len(attempts) >= settings.max_login_attempts:
            # Lock out for the duration
            self._lockouts[identifier] = now + settings.lockout_duration_minutes * 60
            return True

        return False

    def reset_attempts(self, identifier: str) -> None:
        """Reset login attempts for an identifier (on successful login).

        Args:
            identifier: User email or IP address
        """
        if identifier in self._attempts:
            del self._attempts[identifier]
        if identifier in self._lockouts:
            del self._lockouts[identifier]


# Global instance for dependency injection
login_tracker = LoginAttemptTracker()


class UserRole(BaseModel):
    """User role definition for RBAC."""

    value: str
    label: str
    permissions: list[str] = []

    def can(self, permission: str) -> bool:
        """Check if this role has a specific permission."""
        return permission in self.permissions or "admin" in [p.split(":")[0] for p in self.permissions]


# Role constants
class Role:
    """Predefined user roles."""

    LEARNER = UserRole(
        value="learner",
        label="Learner",
        permissions=["profile:read", "roadmaps:read", "simulator:participate", "ai_mentor:query"],
    )

    MENTOR = UserRole(
        value="mentor",
        label="Mentor",
        permissions=["profile:read", "roadmaps:read", "simulator:participate", "ai_mentor:query", "learner:read"],
    )

    ADMIN = UserRole(
        value="admin",
        label="Admin",
        permissions=["*"],
    )


def get_current_user_role(role_value: str) -> UserRole | None:
    """Get a UserRole by its value.

    Args:
        role_value: The role value (e.g., "learner", "mentor", "admin")

    Returns:
        UserRole instance or None if not found
    """
    roles = {
        "learner": Role.LEARNER,
        "mentor": Role.MENTOR,
        "admin": Role.ADMIN,
    }
    return roles.get(role_value)


def require_role(allowed_roles: list[str]):
    """Dependency factory for role-based access control.

    Args:
        allowed_roles: List of role values that are allowed to access the endpoint

    Returns:
        Dependency function for FastAPI
    """
    from fastapi import HTTPException, Depends

    def dependency(current_user: dict = Depends(get_current_user)):  # type: ignore
        user_role = current_user.get("role", "learner")
        if user_role not in allowed_roles:
            raise HTTPException(
                status_code=403,
                detail=f"Insufficient permissions. Required: {', '.join(allowed_roles)}, Got: {user_role}",
            )
        return current_user

    return dependency


from fastapi import Depends, Header, HTTPException, status
from uuid import UUID


async def get_current_user(
    authorization: str | None = Header(None),
) -> dict:
    """Dependency to get the current authenticated user from JWT token.

    Extracts the Bearer token from the ``Authorization`` header, verifies it
    is an access token, looks up the learner in the database, and returns a
    dict with user profile fields.

    Args:
        authorization: The ``Authorization: Bearer <token>`` header value.

    Returns:
        A dict with the learner's id, email, role, and profile fields.

    Raises:
        HTTPException: 401 if the token is missing, invalid, expired, or the
            user is not found or inactive.
    """
    if authorization is None or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Authorization header",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = authorization[len("Bearer "):]

    try:
        payload = verify_token_access(token)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )

    subject = payload.get("sub")
    if not subject or ":" not in subject:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token subject",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id_str, _email = subject.split(":", 1)

    try:
        user_id = UUID(user_id_str)
    except (ValueError, AttributeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid user ID in token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    async with get_db() as db:
        result = await db.execute(select(Learner).where(Learner.id == user_id))
        user = result.scalar_one_or_none()

        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or account disabled",
                headers={"WWW-Authenticate": "Bearer"},
            )

        learner_profile = getattr(user, "learner_profile", None)

        return {
            "id": str(user.id),
            "email": user.email,
            "role": user.role,
            "is_active": user.is_active,
            "is_superuser": getattr(user, "is_superuser", False),
            "created_at": user.created_at,
            "last_login_at": user.last_login_at,
            "onboarding_complete": (
                learner_profile.onboarding_complete if learner_profile else False
            ),
        }


# Convenience functions
def create_tokens(user_id: int, email: str) -> dict[str, str]:
    """Create access and refresh tokens for a user.

    Args:
        user_id: User database ID
        email: User email address

    Returns:
        Dictionary with access_token and refresh_token
    """
    access_token = JWTManager.create_access_token(
        subject=f"{user_id}:{email}"
    )
    refresh_token = JWTManager.create_refresh_token(
        subject=f"{user_id}:{email}"
    )
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "expires_in": settings.access_token_expire_minutes * 60,
    }


def verify_token_access(token: str) -> dict:
    """Verify a token has access token type and return payload.

    Args:
        token: JWT access token

    Returns:
        Decoded payload dict

    Raises:
        ValueError: If token is invalid, expired, or wrong type
    """
    payload = JWTManager.decode_token(token)
    token_type = payload.get("type")
    if token_type != "access":
        raise ValueError("Token is not an access token")
    return payload


def verify_token_refresh(token: str) -> dict:
    """Verify a token has refresh token type and return payload.

    Args:
        token: JWT refresh token

    Returns:
        Decoded payload dict

    Raises:
        ValueError: If token is invalid, expired, or wrong type
    """
    payload = JWTManager.decode_token(token)
    token_type = payload.get("type")
    if token_type != "refresh":
        raise ValueError("Token is not a refresh token")
    return payload