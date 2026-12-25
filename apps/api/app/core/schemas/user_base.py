"""Base user schemas shared across authentication and profile endpoints.

All schemas use ``ConfigDict(extra='forbid')`` to catch unexpected fields early.
"""

from __future__ import annotations

from typing import Optional, List, Literal, Any

from pydantic import Field, field_validator

from pydantic import BaseModel


class UserBase(BaseModel):
    """Base schema with common user fields used across auth and profile endpoints.

    Contains email field with validation shared by RegisterSchema, LoginSchema,
    and UserProfileSchema.
    """

    email: str = Field(
        ...,
        description="User email address",
        format="email",
        min_length=5,
        max_length=255,
    )

    @field_validator("email")
    @classmethod
    def email_must_be_valid(cls, v: str) -> str:
        """Basic email validation - check for @ and domain."""
        if "@" not in v:
            raise ValueError("Invalid email address - must contain @")
        if "." not in v.split("@")[1]:
            raise ValueError("Invalid email address - must have a domain")
        return v

    model_config = {
        "extra": "forbid",
        "json_schema_extra": {
            "example": {
                "email": "user@example.com",
            }
        },
    }