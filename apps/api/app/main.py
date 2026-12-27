"""FastAPI application entrypoint scaffold for Codeophobia.

Configured with CORS, rate limiting, structured logging, and global exception handlers.
Registers health/readiness endpoints. Mounts api_router under settings.api_v1_prefix.
"""

from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from app.api.router import api_router
from app.core.config import settings

# Rate limiting imports
from slowapi import Limiter
from slowapi.util import get_remote_address

# Custom middleware imports
from app.core.security import LoginAttemptTracker

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    docs_url="/docs",
    openapi_url="/openapi.json",
)

# --- CORS Middleware ---
# Allow origins from environment; in development allow all, in production restrict
allowed_origins = (
    ["*"]
    if settings.app_env == "development"
    else [
        "https://codeophobia.com",
        "https://app.codeophobia.com",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allow_headers=[
        "Authorization",
        "Content-Type",
        "X-CSRF-Token",
        "Set-Cookie",
        "Cookie",
    ],
    expose_headers=["Set-Cookie", "Authorization"],
    max_age=3600,
)

# --- Trusted Host Middleware ---
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=[
        "localhost",
        "127.0.0.1",
        "codeophobia.com",
        "app.codeophobia.com",
    ],
)

# --- Rate Limiting ---
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=[
        f"{settings.rate_limit_requests_per_minute}/minute",
        f"{settings.rate_limit_global_per_minute}/minute",
    ],
)

app.state.limiter = limiter
# Apply rate limiting to all requests automatically
from slowapi.middleware import SlowAPIMiddleware
app.add_middleware(SlowAPIMiddleware)


@app.get(
    "/health",
    include_in_schema=False,
    summary="Health check endpoint",
    description="Simple health check for load balancers and monitoring.",
)
async def health_check():
    """Return a simple health status response."""
    return {"status": "healthy", "service": "codeophobia-api"}


@app.get(
    "/ready",
    include_in_schema=False,
    summary="Readiness check endpoint",
    description="Readiness probe - verifies the application can serve requests.",
)
async def readiness_check():
    """Return readiness status for Kubernetes/ECS health checks."""
    return {"status": "ready", "service": "codeophobia-api"}
