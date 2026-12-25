"""Application settings loaded from environment variables.

All secrets and configuration are managed through environment variables.
Required for non-development environments: SECRET_KEY, DATABASE_URL, etc.
"""

from __future__ import annotations

from typing import Literal

from pydantic import Field, EmailStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime settings for the Codeophobia API."""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
        populate_by_name=True
    )

    # App settings
    app_name: str = "Codeophobia API"
    app_env: Literal["development", "staging", "production"] = "development"
    api_v1_prefix: str = "/api/v1"

    # Database
    database_url: str = Field(
        default="postgresql+asyncpg://localhost:5432/codeophobia",
        description="PostgreSQL database connection URL"
    )
    db_pool_size: int = 10
    db_max_overflow: int = 20
    db_pool_timeout: int = 30

    # JWT Settings
    secret_key: str = Field(
        default="dev-secret-key-change-in-production",
        description="Secret key for JWT signing - MUST be changed in production"
    )
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    # Password Policy
    min_password_length: int = 8
    password_require_uppercase: bool = True
    password_require_lowercase: bool = True
    password_require_digit: bool = True
    password_require_special: bool = True

    # Security
    max_login_attempts: int = 5
    lockout_duration_minutes: int = 15

    # Rate Limiting
    rate_limit_requests_per_minute: int = 100
    rate_limit_global_per_minute: int = 1000

    # Token Blacklist (for logout)
    # In production, this should use Redis
    # Using in-memory set for simplicity in development
    @property
    def token_blacklist(self) -> set[str]:
        """Access token blacklist. Use Redis in production."""
        if not hasattr(self, '_token_blacklist'):
            self._token_blacklist: set[str] = set()
        return self._token_blacklist


settings = Settings()