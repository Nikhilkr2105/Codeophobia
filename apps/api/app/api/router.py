"""Top-level API router aggregating versioned domain routers.

All routers currently expose empty ``APIRouter`` boundaries awaiting Phase 1 implementation.
"""

from __future__ import annotations

from fastapi import APIRouter

from app.api.v1 import (
    assessments,
    auth,
    courses,
    gamification,
    lessons,
    mentor,
    onboarding,
    passport,
    roadmaps,
    simulator,
    users,
    workspace,
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(onboarding.router, prefix="/onboarding", tags=["onboarding"])
api_router.include_router(roadmaps.router, prefix="/roadmaps", tags=["roadmaps"])
api_router.include_router(courses.router, prefix="/courses", tags=["courses"])
api_router.include_router(lessons.router, prefix="/lessons", tags=["lessons"])
api_router.include_router(assessments.router, prefix="/assessments", tags=["assessments"])
api_router.include_router(mentor.router, prefix="/mentor", tags=["mentor"])
api_router.include_router(workspace.router, prefix="/workspace", tags=["workspace"])
api_router.include_router(simulator.router, prefix="/simulator", tags=["simulator"])
api_router.include_router(gamification.router, prefix="/gamification", tags=["gamification"])
api_router.include_router(passport.router, prefix="/passport", tags=["passport"])
