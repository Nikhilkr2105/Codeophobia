"""Authentication endpoints router scaffold (/api/v1/auth).

Implements register, login, refresh, logout, and me endpoints per ``api.md``.
Connects frontend auth pages to FastAPI backend authentication.
"""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse

from app.core.dependencies import get_auth_service, get_current_user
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

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=TokenResponseSchema,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user account",
    description="Create a new user account with email and password. "
    "Password is hashed with Argon2id before storage. "
    "Returns JWT access and refresh tokens on successful registration.",
)
async def register(
    payload: RegisterSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> TokenResponseSchema:
    """Handle user registration.

    Validates registration input, creates user account with Argon2id
    password hashing, and issues JWT tokens.

    Args:
        payload: RegisterSchema with email and password
        auth_service: AuthService dependency

    Returns:
        TokenResponseSchema with access_token, refresh_token, and user profile

    Raises:
        HTTPException: If user with email already exists (400)
    """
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
    "Tracks login attempts and enforces lockout after max attempts.",
)
async def login(
    payload: LoginSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> TokenResponseSchema:
    """Handle user login.

    Validates credentials against stored Argon2id hash, tracks failed attempts,
    and issues JWT tokens on successful authentication.

    Args:
        payload: LoginSchema with email and password
        auth_service: AuthService dependency

    Returns:
        TokenResponseSchema with access_token, refresh_token, and user profile

    Raises:
        HTTPException: If credentials invalid (401) or account locked (429)
    """
    try:
        result = await auth_service.login(
            email=payload.email,
            password=payload.password,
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
    "Implements token rotation to prevent reuse attacks.",
)
async def refresh(
    payload: RefreshSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> TokenResponseSchema:
    """Handle token refresh.

    Validates the refresh token and issues new access and refresh tokens
    with rotation (old refresh token invalidated).

    Args:
        payload: RefreshSchema with refresh_token
        auth_service: AuthService dependency

    Returns:
        TokenResponseSchema with new tokens and user profile

    Raises:
        HTTPException: If refresh token invalid or expired (401)
    """
    try:
        result = await auth_service.refresh_tokens(refresh_token=payload.refresh_token)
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
    "Adds token to blacklist to prevent reuse.",
)
async def logout(
    payload: RefreshSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> AuthErrorSchema:
    """Handle user logout.

    Invalidates the refresh token and logs the user out.

    Args:
        refresh_str: Valid JWT refresh token
        auth_service: AuthService dependency

    Returns:
        AuthErrorSchema with success status

    Raises:
        HTTPException: If refresh token invalid (401)
    """
    try:
        result = await auth_service.logout(refresh_token=payload.refresh_token)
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
    "Sends reset token via email (implementation pending email service integration).",
)
async def forgot_password(
    payload: ForgotPasswordSchema,
    auth_service: AuthService = Depends(get_auth_service),
) -> AuthErrorSchema:
    """Handle password reset request.

    Generates a reset token and sends it via email. In production,
    integrates with email service (SendGrid, SES, etc.).

    Args:
        payload: ForgotPasswordSchema with email
        auth_service: AuthService dependency

    Returns:
        AuthErrorSchema with success status

    Raises:
        HTTPException: If email format invalid (400)
    """
    try:
        result = await auth_service.forgot_password(email=payload.email)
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