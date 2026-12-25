"""Onboarding endpoints router (/api/v1/onboarding).

Implements the 5-step student onboarding completion endpoint.
Connects frontend onboarding page to FastAPI backend.
"""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse

from app.core.dependencies import get_auth_service, get_current_user
from app.schemas.user import OnboardingCompleteSchema
from app.services.auth_service import AuthService

router = APIRouter(prefix="/onboarding", tags=["Onboarding"])


@router.post(
    "/complete",
    response_model=dict,
    status_code=status.HTTP_200_OK,
    summary="Complete student onboarding",
    description="Complete the 5-step student onboarding flow. "
    "Updates the user's learner profile with experience level, interests, "
    "career goals, and weekly commitment hours. Sets onboarding_complete=True.",
)
async def complete_onboarding(
    payload: OnboardingCompleteSchema,
    current_user: dict = Depends(get_current_user),
    auth_service: AuthService = Depends(get_auth_service),
) -> dict:
    """Handle onboarding completion.

    Takes onboarding data from the 5-step flow and updates the user's
    learner profile, setting onboarding_complete=True.

    Args:
        payload: OnboardingCompleteSchema with experience_level, interests,
                 career_goals, and weekly_commitment_hours
        current_user: Current authenticated user from JWT
        auth_service: AuthService dependency

    Returns:
        Dictionary with success status and updated user profile

    Raises:
        HTTPException: If user not found (404) or onboarding already complete (400)
    """
    try:
        # Extract user_id from current_user
        user_id = current_user.get("id")
        if not user_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not authenticated",
            )

        result = await auth_service.complete_onboarding(
            user_id=user_id,
            experience_level=payload.experience_level,
            interests=payload.interests,
            career_goals=payload.career_goals,
            weekly_commitment_hours=payload.weekly_commitment_hours,
        )
        return result
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )