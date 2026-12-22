"""FastAPI application entrypoint scaffold for Codeophobia.

TODO:
- Configure CORS, structured logging, rate limiting, and global exception handlers.
- Register health/readiness endpoints.
- Mount ``api_router`` under ``settings.api_v1_prefix`` once feature endpoints are ready.
"""

from __future__ import annotations

from fastapi import FastAPI

from app.api.router import api_router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    docs_url="/docs",
    openapi_url="/openapi.json",
)

app.include_router(api_router, prefix=settings.api_v1_prefix)
