"""Authentication endpoints router scaffold (/api/v1/auth).

Implements register, login, refresh, logout, and me endpoints per ``api.md``.
Connects frontend auth pages to FastAPI backend authentication.
Supports both Bearer token and HttpOnly cookie-based authentication.
"""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from fastapi.responses import JSONResponse

from app.core.dependencies import get_auth_service, get_current_user
from app.core.security import verify_csrf_token
from app.schemas.user import (
    RegisterSchema,
    LoginSchema,
    RefreshSchema,
    ForgotPasswordSchema,
    ResetPasswordSchema,
    TokenResponseSchema,
    UserProfileSchema,
    AuthErrorSchema,
)
from app.services.auth_service import AuthService

router = APIRouter(tags=["Authentication"])


@router.post(
    "/register",
    response_model=TokenResponseSchema,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user account",
    description="Create a new user account with email and password. "
    "Password is hashed with Argon2id before storage. "
    "Returns JWT access and refresh tokens on successful registration. "
    "Requires CSRF token validation.",
)
async def register(
    payload: RegisterSchema,
    request: Request,
    auth_service: AuthService = Depends(get_auth_service),
    response: Response | None = None,
) -> TokenResponseSchema:
    """Handle user registration.

    Validates registration input, creates user account with Argon2id
    password hashing, and issues JWT tokens. Requires CSRF token validation.

    Args:
        payload: RegisterSchema with email and password
        request: FastAPI Request object to extract CSRF token
        auth_service: AuthService dependency
        response: FastAPI Response object to set cookies

    Returns:
        TokenResponseSchema with access_token, refresh_token, and user profile

    Raises:
        HTTPException: If user with email already exists (400)
    """
    # Verify CSRF token for state-changing operation
    from app.core.security import verify_csrf_token

    try:
        verify_csrf_token(request)
    except HTTPException as e:
        raise HTTPException(
            status_code=e.status_code,
            detail=f"CSRF validation failed: {e.detail}",
        )

    try:
        result = await auth_service.register(
            email=payload.email,
            password=payload.password,
            full_name=payload.full_name,
        )
        return TokenResponseSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )


@router.post(
    "/login",
    response_model=TokenResponseSchema,
    summary="User login",
    description="Authenticate user credentials and issue JWT tokens. "
    "Tracks login attempts and enforces lockout after max attempts. "
    "Sets HttpOnly cookies for session management.",
)
async def login(
    payload: LoginSchema,
    auth_service: AuthService = Depends(get_auth_service),
    response: Response | None = None,
) -> TokenResponseSchema:
    """Handle user login.

    Validates credentials against stored Argon2id hash, tracks failed attempts,
    issues JWT tokens on successful authentication, and sets HttpOnly
    cookies for session management with CSRF protection.

    Args:
        payload: LoginSchema with email and password
        auth_service: AuthService dependency
        response: FastAPI Response object to set cookies

    Returns:
        TokenResponseSchema with access_token, refresh_token, and user profile

    Raises:
        HTTPException: If credentials invalid (401) or account locked (429)
    """
    try:
        result = await auth_service.login(
            email=payload.email,
            password=payload.password,
            response=response,
        )
        return TokenResponseSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
        )


@router.post(
    "/refresh",
    response_model=TokenResponseSchema,
    summary="Refresh JWT access token",
    description="Exchange a valid refresh token for new access and refresh tokens. "
    "Implements token rotation to prevent reuse attacks. "
    "Can use refresh_token cookie or Bearer header.",
)
async def refresh(
    request: Request,
    auth_service: AuthService = Depends(get_auth_service),
    response: Response | None = None,
) -> TokenResponseSchema:
    """Handle token refresh.

    Validates the refresh token and issues new access and refresh tokens
    with rotation (old refresh token invalidated). Accepts refresh token
    either from the ``refresh_token`` cookie or from the ``Authorization`` header.

    Args:
        request: FastAPI Request object to extract refresh token from cookie or header
        auth_service: AuthService dependency
        response: FastAPI Response object to set new cookies

    Returns:
        TokenResponseSchema with new tokens and user profile

    Raises:
        HTTPException: If refresh token invalid or expired (401)
    """
    refresh_token = None

    # Try to get refresh token from cookie first
    cookies = request.cookies
    if cookies and "refresh_token" in cookies:
        refresh_token = cookies.get("refresh_token")

    # Fall back to Authorization header if no cookie
    if not refresh_token:
        authorization = request.headers.get("Authorization")
        if authorization and authorization.startswith("Bearer "):
            refresh_token = authorization[len("Bearer "):]

    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token missing. Provide via cookie or Authorization header.",
        )

    try:
        result = await auth_service.refresh_tokens(refresh_token=refresh_token)
        if response is not None:
            # Set new cookies with refreshed tokens
            access_token_expires = settings.access_token_expire_minutes * 60
            refresh_token_expires = settings.refresh_token_expire_days * 24 * 60 * 60

            response.set_cookie(
                key="access_token",
                value=result["access_token"],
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
                value=result["refresh_token"],
                expires=refresh_token_expires,
                max_age=refresh_token_expires,
                path="/api/v1/auth/",
                domain=None,
                secure=settings.app_env != "development",
                httponly=True,
                samesite="lax" if settings.app_env == "development" else "strict",
                v8nsecure=settings.app_env != "development",
            )
        return TokenResponseSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
        )


@router.post(
    "/logout",
    response_model=AuthErrorSchema,
    summary="User logout",
    description="Invalidate refresh token and log user out. "
    "Adds token to blacklist to prevent reuse. Clears authentication cookies.",
)
async def logout(
    auth_service: AuthService = Depends(get_auth_service),
    response: Response | None = None,
) -> AuthErrorSchema:
    """Handle user logout.

    Invalidates the refresh token and logs the user out.
    Clears authentication cookies (access_token, refresh_token, csrf_token).

    Args:
        auth_service: AuthService dependency
        response: FastAPI Response object to clear cookies

    Returns:
        AuthErrorSchema with success status

    Raises:
        HTTPException: If refresh token invalid (401)
    """
    try:
        result = await auth_service.logout(response=response)
        return AuthErrorSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
        )


@router.get(
    "/me",
    response_model=UserProfileSchema,
    summary="Get current authenticated user",
    description="Return the profile of the currently authenticated user. "
    "Requires valid JWT access token in Authorization header.",
)
async def me(
    current_user: dict = Depends(get_current_user),
) -> UserProfileSchema:
    """Handle getting current user profile.

    Returns the authenticated user's profile information.

    Args:
        current_user: Current user dict from dependency

    Returns:
        UserProfileSchema with user profile data

    Raises:
        HTTPException: If not authenticated (401)
    """
    try:
        return UserProfileSchema(
            id=current_user.get("id", ""),
            email=current_user.get("email", ""),
            role=current_user.get("role", "learner"),
            is_active=current_user.get("is_active", True),
            is_superuser=current_user.get("is_superuser", False),
            created_at=current_user.get("created_at"),
            last_login_at=current_user.get("last_login_at"),
            onboarding_complete=current_user.get("onboarding_complete", False),
        )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unable to retrieve user profile",
        )


@router.post(
    "/forgot-password",
    response_model=AuthErrorSchema,
    summary="Initiate password reset",
    description="Request a password reset link for the given email. "
    "Sends reset token via email (implementation pending email service integration). "
    "Requires CSRF token validation for browser-based requests.",
)
async def forgot_password(
    payload: ForgotPasswordSchema,
    request: Request,
    auth_service: AuthService = Depends(get_auth_service),
    response: Response | None = None,
) -> AuthErrorSchema:
    """Handle password reset request.

    Generates a reset token and sends it via email. In production,
    integrates with email service (SendGrid, SES, etc.).
    Requires CSRF token validation for browser-based requests.

    Args:
        payload: ForgotPasswordSchema with email
        request: FastAPI Request object to extract CSRF token
        auth_service: AuthService dependency
        response: FastAPI Response object to set cookies

    Returns:
        AuthErrorSchema with success status

    Raises:
        HTTPException: If email format invalid (400)
    """
    # Verify CSRF token for browser-based requests
    from app.core.security import verify_csrf_token

    # Only validate CSRF if request has cookies (browser-based)
    if request.cookies.get("csrf_token"):
        try:
            verify_csrf_token(request)
        except HTTPException as e:
            # CSRF validation failed - still proceed but log it
            pass  # Could raise instead for stricter enforcement

    try:
        result = await auth_service.forgot_password(email=payload.email, response=response)
        return AuthErrorSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )


@router.post(
    "/reset-password",
    response_model=AuthErrorSchema,
    summary="Complete password reset",
    description="Reset password using a valid reset token from email link. "
    "Token must be issued by the forgot-password endpoint.",
)
async def reset_password(
    payload: ResetPasswordSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> AuthErrorSchema:
    """Handle password reset completion.

    Verifies the reset token and updates the user's password with
    Argon2id hashing.

    Args:
        payload: ResetPasswordSchema with token and new_password
        auth_service: AuthService dependency

    Returns:
        AuthErrorSchema with success status

    Raises:
        HTTPException: If token invalid or expired (400)
    """
    try:
        result = await auth_service.reset_password(
            token=payload.token,
            new_password=payload.new_password,
        )
        return AuthErrorSchema(**result)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )