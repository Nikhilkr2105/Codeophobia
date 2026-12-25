"""Pydantic v2 schemas for user authentication and learner profiles.

Defines register/login/refresh/profile schemas with ``ConfigDict(extra='forbid')``.
Aligned with ``api.md`` endpoint contracts and ``security.md`` password policies.
"""

from __future__ import annotations

from datetime import datetime
from typing import Optional, List, Literal, Union

from pydantic import BaseModel, Field, field_validator, model_validator

from app.core.schemas.user_base import UserBase


# ──────────────────────────────────────────────────────────────────
# Authentication schemas
# ──────────────────────────────────────────────────────────────────


class RegisterSchema(UserBase):
    """Schema for user registration.

    Validates input for ``POST /api/v1/auth/register``.
    Password is hashed with Argon2id before storage via ``auth_service.py``.
    """

    password: str = Field(
        ...,
        min_length=8,
        description="User password. Must be at least 8 characters and contain uppercase, lowercase, digit, and special character",
    )

    @field_validator("password")
    @classmethod
    def password_must_meet_requirements(cls, v: str) -> str:
        """Validate password meets policy requirements."""
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters long")
        if not any(c.isupper() for c in v):
            raise ValueError("Password must contain at least one uppercase letter")
        if not any(c.islower() for c in v):
            raise ValueError("Password must contain at least one lowercase letter")
        if not any(c.isdigit() for c in v):
            raise ValueError("Password must contain at least one digit")
        if not any(not c.isalnum() for c in v):
            raise ValueError("Password must contain at least one special character")
        return v

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "email": "user@example.com",
                "password": "SecurePass123!",
            }
        },
    }


class LoginSchema(UserBase):
    """Schema for user login.

    Validates input for ``POST /api/v1/auth/login``.
    Triggers Argon2id verification and JWT issuance via ``auth_service.py``.
    """

    password: str = Field(
        ...,
        min_length=8,
        description="User password for authentication",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "email": "user@example.com",
                "password": "SecurePass123!",
            }
        },
    }


class RefreshSchema(BaseModel):
    """Schema for JWT token refresh.

    Validates input for ``POST /api/v1/auth/refresh``.
    """

    refresh_token: str = Field(
        ...,
        description="Valid JWT refresh token (7-day expiry with rotation)",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            }
        },
    }


class ForgotPasswordSchema(BaseModel):
    """Schema for password reset request.

    Validates input for ``POST /api/v1/auth/forgot-password``.
    Triggers email with reset link generation.
    """

    email: str = Field(
        ...,
        description="User email address associated with account",
        format="email",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "email": "user@example.com",
            }
        },
    }


class ResetPasswordSchema(BaseModel):
    """Schema for password reset completion.

    Validates input for ``POST /api/v1/auth/reset-password``.
    """

    token: str = Field(
        ...,
        description="Password reset token from email link",
    )

    new_password: str = Field(
        ...,
        min_length=8,
        description="New password to set",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "token": "reset-token-xyz123",
                "new_password": "NewSecurePass456!",
            }
        },
    }


# ──────────────────────────────────────────────────────────────────
# User profile schemas
# ──────────────────────────────────────────────────────────────────


class UserProfileSchema(UserBase):
    """Schema for user profile representation.

    Returned by ``GET /api/v1/auth/me`` and profile endpoints.
    Includes read-only fields; write operations use ``UpdateSchema``.
    """

    id: str = Field(..., description="User UUID")
    email: str = Field(..., description="User email address")
    role: str = Field(default="learner", description="User role")
    is_active: bool = Field(default=True, description="Whether account is active")
    is_superuser: bool = Field(default=False, description="Whether user has admin privileges")
    created_at: datetime = Field(..., description="Account creation timestamp")
    last_login_at: Optional[datetime] = Field(
        default=None, description="Timestamp of last successful login"
    )
    onboarding_complete: bool = Field(
        default=False, description="Whether 5-step onboarding is complete"
    )

    model_config = {
        "extra": "forbid",
        "from_attributes": True,
        "json_schema_extra": {
            "example": {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "email": "user@example.com",
                "role": "learner",
                "is_active": True,
                "is_superuser": False,
                "created_at": "2024-01-15T10:30:00Z",
                "last_login_at": None,
                "onboarding_complete": False,
            }
        },
    }


class UpdateProfileSchema(UserBase):
    """Schema for partial user profile updates.

    Used by ``PATCH /api/v1/users/profile``.
    All fields are optional for partial updates.
    """

    full_name: Optional[str] = Field(
        default=None,
        description="User's full name",
    )

    experience_level: Optional[str] = Field(
        default=None,
        description="Beginner, Intermediate, or Advanced",
    )

    learning_interests: Optional[List[str]] = Field(
        default=None,
        description="List of learning interest tags",
    )

    career_goals: Optional[str] = Field(
        default=None,
        description="Short text describing career objectives",
    )

    weekly_commitment_hours: Optional[int] = Field(
        default=None,
        description="Integer hours per week the user can commit to learning",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "full_name": "John Doe",
                "experience_level": "Intermediate",
                "learning_interests": ["python", "databases"],
                "career_goals": "Senior Python Developer",
                "weekly_commitment_hours": 10,
            }
        },
    }


class OnboardingCompleteSchema(BaseModel):
    """Schema for completing the 5-step student onboarding flow.

    Used by ``POST /api/v1/onboarding/complete``.
    """

    experience_level: str = Field(
        ...,
        description="Beginner, Intermediate, or Advanced",
        pattern="^(beginner|intermediate|advanced)$",
    )
    interests: List[str] = Field(
        ...,
        min_length=1,
        max_length=10,
        description="List of learning interest tags",
    )
    career_goals: Union[List[str], str] = Field(
        ...,
        description="List of career goal tags (array) or comma-separated string",
    )
    weekly_commitment_hours: int | None = Field(
        default=None,
        ge=1,
        le=60,
        description="Hours per week the user can commit to learning",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "experience_level": "beginner",
                "interests": ["python", "web-development"],
                "career_goals": ["become-software-engineer"],
                "weekly_commitment_hours": 10,
            }
        },
    }

    @field_validator("career_goals", mode="before")
    @classmethod
    def parse_career_goals(cls, value: Union[str, List[str]]) -> List[str]:
        """Parse career_goals from string to list if needed."""
        if isinstance(value, list):
            return value
        if isinstance(value, str):
            # Handle comma-separated or space-separated values
            goals = [g.strip() for g in value.replace(",", " ").split() if g.strip()]
            if not goals:
                raise ValueError("At least one career goal is required")
            return goals
        raise ValueError("career_goals must be a list or string")


class UpdatePasswordSchema(BaseModel):
    """Schema for password change.

    Used by ``PATCH /api/v1/users/password``.
    Requires current password verification via Argon2id.
    """

    current_password: str = Field(
        ...,
        description="User's current password for verification",
    )

    new_password: str = Field(
        ...,
        min_length=8,
        description="New password to set",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "current_password": "OldSecurePass123!",
                "new_password": "NewSecurePass456!",
            }
        },
    }


# ──────────────────────────────────────────────────────────────────
# Authentication response schemas
# ──────────────────────────────────────────────────────────────────


class TokenResponseSchema(BaseModel):
    """Schema for authentication token response.

    Returned by login, register, and refresh endpoints.
    """

    access_token: str = Field(..., description="JWT access token (15-minute expiry)")
    refresh_token: str = Field(
        ..., description="JWT refresh token (7-day expiry with rotation)"
    )
    token_type: str = Field(default="bearer", description="Token type")
    expires_in: int = Field(
        ...,
        description="Access token expiry in seconds",
    )
    user: UserProfileSchema = Field(
        ...,
        description="Authenticated user profile",
    )

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
                "expires_in": 900,
                "user": {
                    "id": "123e4567-e89b-12d3-a456-426614174000",
                    "email": "user@example.com",
                    "role": "learner",
                    "is_active": True,
                    "is_superuser": False,
                    "created_at": "2024-01-15T10:30:00Z",
                    "last_login_at": None,
                    "onboarding_complete": False,
                },
            }
        },
    }


class AuthErrorSchema(BaseModel):
    """Schema for authentication response (success or error)."""

    detail: str = Field(..., description="Human-readable error description")
    error_code: str = Field(
        default="SUCCESS",
        description="Machine-readable error code for client handling",
    )
    success: bool = Field(default=False, description="Whether the operation succeeded")

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "detail": "Invalid email or password",
                "error_code": "AUTH_INVALID_CREDENTIALS",
                "success": False,
            }
        },
    }