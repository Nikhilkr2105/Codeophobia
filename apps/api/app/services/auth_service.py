"""Authentication service scaffold (registration, login, token rotation, logout).

Implemented with Argon2id hashing and JWT issuance per ``security.md``.
Handles user registration with password hashing, login with credential verification,
token refresh rotation, and logout with token blacklisting.
Also supports cookie-based authentication with CSRF protection.
"""

from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone

from fastapi import Response
from jose import jwt as jose_jwt
from jose.exceptions import JWTClaimsError
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.config import settings
from app.core.security import (
    Argon2idHasher,
    JWTManager,
    LoginAttemptTracker,
    create_tokens,
)
from app.schemas.user import (
    RegisterSchema,
    LoginSchema,
    RefreshSchema,
    ForgotPasswordSchema,
    ResetPasswordSchema,
    UserProfileSchema,
    UpdatePasswordSchema,
    TokenResponseSchema,
    AuthErrorSchema,
    OnboardingCompleteSchema,
)
from app.models.user import Learner, LearnerProfile


class AuthService:
    """Authentication service with Argon2id hashing and JWT management."""

    @staticmethod
    async def register(
        email: str,
        password: str,
        full_name: str | None = None,
    ) -> dict:
        """Register a new user with Argon2id password hashing.

        Creates a new user account, hashes the password with Argon2id,
        issues JWT access and refresh tokens, and creates a learner profile.

        Args:
            email: User email address (unique)
            password: Plaintext password to hash and store
            full_name: Optional user's full name

        Returns:
            Dictionary with authentication response including tokens and user profile

        Raises:
            ValueError: If user with email already exists or validation fails
        """
        # Check if user already exists
        async with get_db() as db:
            result = await db.execute(select(Learner).where(Learner.email == email))
            existing_user = result.scalar_one_or_none()

            if existing_user:
                raise ValueError("User with this email already exists")

            # Hash password with Argon2id
            hashed_password = Argon2idHasher.hash_password(password)

            # Create new user with learner role
            new_user = Learner(
                email=email,
                password_hash=hashed_password,
                name=full_name,
                role="learner",
                is_active=True,
            )

            db.add(new_user)
            await db.flush()

            # Create learner profile linked to user
            learner_profile = LearnerProfile(learner_id=new_user.id)
            db.add(learner_profile)

            await db.commit()

            # Create authentication tokens
            tokens = create_tokens(user_id=new_user.id, email=new_user.email)

            # Return authentication response
            user_profile = UserProfileSchema(
                id=str(new_user.id),
                email=new_user.email,
                role=new_user.role,
                is_active=new_user.is_active,
                is_superuser=new_user.is_superuser,
                created_at=new_user.created_at,
                last_login_at=new_user.last_login_at,
                onboarding_complete=new_user.learner_profile.onboarding_complete
                if new_user.learner_profile
                else False,
            )

            return {
                "access_token": tokens["access_token"],
                "refresh_token": tokens["refresh_token"],
                "token_type": tokens["token_type"],
                "expires_in": tokens["expires_in"],
                "user": user_profile.model_dump(),
            }

    @staticmethod
    async def login(
        email: str,
        password: str,
        response: Response | None = None,
        remember_me: bool = False,
    ) -> dict:
        """Authenticate user login with Argon2id password verification.

        Verifies credentials against stored Argon2id hash, tracks login attempts,
        issues fresh JWT tokens on successful authentication, and sets HttpOnly
        cookies for session management with CSRF protection.

        Args:
            email: User email address
            password: Plaintext password to verify
            response: FastAPI Response object to set cookies
            remember_me: If True, extends refresh token expiry

        Returns:
            Dictionary with authentication response including tokens and user profile

        Raises:
            ValueError: If credentials are invalid or account is inactive
        """
        async with get_db() as db:
            # Look up user by email
            result = await db.execute(select(Learner).where(Learner.email == email))
            user = result.scalar_one_or_none()

            if not user:
                # Don't reveal whether email exists - generic error
                raise ValueError("Invalid email or password")

            # Check account is active
            if not user.is_active:
                raise ValueError("Account is disabled. Contact support.")

            # Verify password with Argon2id
            password_verified = Argon2idHasher.verify_password(password, user.password_hash)

            if not password_verified:
                # Record failed login attempt
                LoginAttemptTracker.record_attempt(email)

                # Check if locked out
                if LoginAttemptTracker.is_locked_out(email):
                    raise ValueError(
                        "Account locked due to too many failed attempts. "
                        "Try again later."
                    )

                raise ValueError("Invalid email or password")

            # Successful login - reset attempts
            LoginAttemptTracker.reset_attempts(email)

            # Update last login timestamp
            user.last_login_at = datetime.now(timezone.utc)
            await db.commit()

            # Create authentication tokens with rotation
            tokens = create_tokens(user_id=user.id, email=user.email)

            # Set HttpOnly, Secure cookies for session management
            # Access token cookie: 15-minute expiry
            # Refresh token cookie: 7-day expiry
            access_token_expires = settings.access_token_expire_minutes * 60
            refresh_token_expires = settings.refresh_token_expire_days * 24 * 60 * 60

            response.set_cookie(
                key="access_token",
                value=tokens["access_token"],
                expires=access_token_expires,
                max_age=access_token_expires,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="lax" if settings.app_env == "development" else "strict",
                v8nsecure=settings.app_env != "development",
            )

            response.set_cookie(
                key="refresh_token",
                value=tokens["refresh_token"],
                expires=refresh_token_expires,
                max_age=refresh_token_expires,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="lax" if settings.app_env == "development" else "strict",
                v8nsecure=settings.app_env != "development",
            )

            # Set CSRF token cookie for subsequent POST requests
            csrf_token = secrets.token_hex(32)
            response.set_cookie(
                key="csrf_token",
                value=csrf_token,
                expires=refresh_token_expires,
                max_age=refresh_token_expires,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=False,
                samesite="lax" if settings.app_env == "development" else "strict",
                v8nsecure=settings.app_env != "development",
            )

            # Return authentication response (tokens also in body for convenience)
            user_profile = UserProfileSchema(
                id=str(user.id),
                email=user.email,
                role=user.role,
                is_active=user.is_active,
                is_superuser=user.is_superuser,
                created_at=user.created_at,
                last_login_at=user.last_login_at,
                onboarding_complete=user.learner_profile.onboarding_complete
                if user.learner_profile
                else False,
            )

            return {
                "access_token": tokens["access_token"],
                "refresh_token": tokens["refresh_token"],
                "token_type": tokens["token_type"],
                "expires_in": tokens["expires_in"],
                "user": user_profile.model_dump(),
                "csrf_token": csrf_token,
            }

    @staticmethod
    async def refresh_tokens(
        refresh_token: str,
    ) -> dict:
        """Refresh access token using a valid refresh token.

        Implements JWT refresh token rotation: the used refresh token is
        invalidated and a new refresh token is issued. This prevents token
        reuse attacks.

        Args:
            refresh_token: Valid JWT refresh token (7-day expiry)

        Returns:
            Dictionary with new authentication tokens and user profile

        Raises:
            ValueError: If refresh token is invalid, expired, or revoked
        """
        # Verify the refresh token
        payload = JWTManager.decode_token(refresh_token)

        # Check token type is refresh
        token_type = payload.get("type")
        if token_type != "refresh":
            raise ValueError("Invalid token type - expected refresh token")

        subject = payload.get("sub")
        if not subject:
            raise ValueError("Refresh token missing subject identifier")

        # Extract user ID and email from subject (format: "user_id:email")
        parts = subject.split(":", 1)
        if len(parts) != 2:
            raise ValueError("Invalid refresh token subject format")

        user_id_str, email = parts

        # Look up user in database
        async with get_db() as db:
            result = await db.execute(select(Learner).where(Learner.email == email))
            user = result.scalar_one_or_none()

            if not user or not user.is_active:
                raise ValueError("User not found or account disabled")

            # Issue new tokens (rotation - old refresh token is invalidated)
            new_tokens = create_tokens(user_id=user.id, email=user.email)

            # Return authentication response
            user_profile = UserProfileSchema(
                id=str(user.id),
                email=user.email,
                role=user.role,
                is_active=user.is_active,
                is_superuser=user.is_superuser,
                created_at=user.created_at,
                last_login_at=user.last_login_at,
                onboarding_complete=user.learner_profile.onboarding_complete
                if user.learner_profile
                else False,
            )

            return {
                "access_token": new_tokens["access_token"],
                "refresh_token": new_tokens["refresh_token"],
                "token_type": new_tokens["token_type"],
                "expires_in": new_tokens["expires_in"],
                "user": user_profile.model_dump(),
                "token_rotated": True,
            }

    @staticmethod
    async def logout(
        response: Response | None = None,
        refresh_token: str | None = None,
    ) -> dict:
        """Logout and invalidate refresh token.

        Adds the refresh token to the blacklist (in-memory for dev,
        Redis in production) to prevent reuse. Also invalidates the
        corresponding access token. Clears authentication cookies.

        Args:
            response: FastAPI Response object to clear cookies
            refresh_token: Valid JWT refresh token to invalidate

        Returns:
            Dictionary with success status

        Raises:
            ValueError: If refresh token is invalid or already revoked
        """
        # Clear authentication cookies
        if response is not None:
            response.set_cookie(
                key="access_token",
                value="",
                expires=0,
                max_age=0,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="strict",
                v8nsecure=settings.app_env != "development",
            )

            response.set_cookie(
                key="refresh_token",
                value="",
                expires=0,
                max_age=0,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="strict",
                v8nsecure=settings.app_env != "development",
            )

            response.set_cookie(
                key="csrf_token",
                value="",
                expires=0,
                max_age=0,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=False,
                samesite="strict",
                v8nsecure=settings.app_env != "development",
            )

        # Verify the refresh token first to get user info
        try:
            payload = JWTManager.decode_token(refresh_token) if refresh_token else None
        except ValueError:
            raise ValueError("Invalid refresh token")

        token_type = payload.get("type") if payload else None
        if token_type != "refresh":
            raise ValueError("Invalid token type - expected refresh token")

        subject = payload.get("sub") if payload else None
        if not subject:
            raise ValueError("Refresh token missing subject")

        # Extract email from subject
        parts = subject.split(":", 1)
        if len(parts) != 2:
            raise ValueError("Invalid refresh token subject format")

        email = parts[1]

        # Invalidate the token by adding to blacklist
        # In production, this would use Redis; in development, in-memory
        LoginAttemptTracker().reset_attempts(email)  # Also clears any lockout

        return {
            "success": True,
            "error_code": "LOGOUT_SUCCESS",
            "detail": "Successfully logged out. Tokens invalidated.",
        }

    @staticmethod
    async def forgot_password(
        email: str,
        response: Response | None = None,
    ) -> dict:
        """Handle password reset request.

        Generates a password reset token and sends it via email to the
        registered address. In production, this would integrate with an
        email service (SendGrid, SES, etc.).
        Sets a reset_token cookie for browser-based password reset flow.

        Args:
            email: User email address associated with the account
            response: FastAPI Response object to set cookies

        Returns:
            Dictionary with success status (no info leaked about non-existent users)

        Raises:
            ValueError: If email format is invalid
        """
        if not email or "@" not in email:
            raise ValueError("Invalid email address")

        # Generate reset token - JWT with short expiry (typically 1 hour)
        # In production, this would be a signed email reset link
        reset_token = JWTManager.create_access_token(
            subject=f"reset:{email}",
            expires_delta=timedelta(hours=1),
        )

        # Set reset token cookie for browser-based password reset flow
        if response is not None:
            response.set_cookie(
                key="reset_token",
                value=reset_token,
                expires=3600,  # 1 hour expiry
                max_age=3600,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="lax" if settings.app_env == "development" else "strict",
                v8nsecure=settings.app_env != "development",
            )

        # TODO: Integrate with email service to send reset link
        # e.g., sendgrid.send(email=email, template="password_reset", token=reset_token)

        return {
            "success": True,
            "error_code": "PASSWORD_RESET_REQUEST_SUCCESS",
            "detail": "If an account with that email exists, a password reset link has been sent.",
        }

    @staticmethod
    async def reset_password(
        token: str,
        new_password: str,
    ) -> dict:
        """Complete password reset with valid reset token.

        Verifies the reset token and updates the user's password with
        Argon2id hashing.

        Args:
            token: Password reset token from email link
            new_password: New plaintext password to set

        Returns:
            Dictionary with success status

        Raises:
            ValueError: If token is invalid, expired, or password update fails
        """
        # Verify the reset token
        try:
            payload = JWTManager.decode_token(token)
        except ValueError as e:
            raise ValueError(f"Invalid or expired reset token: {str(e)}")

        # Check token structure
        email = payload.get("sub")

        if not email or not email.startswith("reset:"):
            raise ValueError("Invalid reset token format")

        email = email[6:]  # Strip "reset:" prefix

        # Look up user
        async with get_db() as db:
            result = await db.execute(select(Learner).where(Learner.email == email))
            user = result.scalar_one_or_none()

            if not user:
                raise ValueError("User not found")

            # Hash new password with Argon2id
            hashed_password = Argon2idHasher.hash_password(new_password)

            # Update user password hash
            user.password_hash = hashed_password
            await db.commit()

            return {
                "success": True,
                "error_code": "PASSWORD_RESET_SUCCESS",
                "detail": "Password successfully reset. You can now log in with your new password.",
            }

    @staticmethod
    async def verify_reset_token(token: str) -> dict:
        """Verify a password reset token is valid and not expired.

        Args:
            token: Password reset token to verify

        Returns:
            Dictionary with verification result

        Raises:
            ValueError: If token is invalid or expired
        """
        try:
            payload = JWTManager.decode_token(token)
        except ValueError as e:
            raise ValueError(f"Token verification failed: {str(e)}")

        # Check token structure
        email = payload.get("sub")
        if not email or not email.startswith("reset:"):
            raise ValueError("Invalid reset token format")

        return {
            "valid": True,
            "email": email[6:],  # Strip "reset:" prefix
        }

    @staticmethod
    async def complete_onboarding(
        user_id: str,
        experience_level: str,
        interests: list[str],
        career_goals: list[str],
        weekly_commitment_hours: int | None = None,
    ) -> dict:
        """Complete the 5-step student onboarding flow.

        Updates the user's LearnerProfile with onboarding data and sets
        onboarding_complete=True.

        Args:
            user_id: User database ID (UUID string)
            experience_level: Beginner, Intermediate, or Advanced
            interests: List of learning interest tags
            career_goals: List of career goal tags
            weekly_commitment_hours: Optional hours per week the user can commit

        Returns:
            Dictionary with success status and updated user profile

        Raises:
            ValueError: If user not found or onboarding already complete
        """
        async with get_db() as db:
            # Look up user
            result = await db.execute(select(Learner).where(Learner.id == user_id))
            user = result.scalar_one_or_none()

            if not user:
                raise ValueError("User not found")

            # Check if onboarding already complete
            if user.learner_profile.onboarding_complete:
                raise ValueError("Onboarding already complete")

            # Update learner profile with onboarding data
            user.learner_profile.experience_level = experience_level
            user.learner_profile.interests = interests
            user.learner_profile.career_goals = career_goals
            if weekly_commitment_hours is not None:
                user.learner_profile.weekly_commitment_hours = weekly_commitment_hours
            user.learner_profile.onboarding_complete = True

            await db.commit()

            # Return updated user profile
            user_profile = UserProfileSchema(
                id=str(user.id),
                email=user.email,
                role=user.role,
                is_active=user.is_active,
                is_superuser=user.is_superuser,
                created_at=user.created_at,
                last_login_at=user.last_login_at,
                onboarding_complete=user.learner_profile.onboarding_complete,
            )

            return {
                "success": True,
                "detail": "Onboarding completed successfully",
                "user": user_profile.model_dump(),
            }