"""Application settings scaffold loaded from environment variables.

TODO:
- Add database, JWT, Redis, AI provider, and integration settings with validation.
- Enforce required secrets in non-development environments.
"""

from __future__ import annotations

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime settings for the Codeophobia API."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "Codeophobia API"
    app_env: str = "development"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/codeophobia"


settings = Settings()
