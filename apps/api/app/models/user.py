"""User and learner profile ORM models using async SQLAlchemy 2.0.

Reference tables in ``database.md``: ``learners``, ``learner_profiles``.
"""

from __future__ import annotations

import uuid

from sqlalchemy import (
    UUID,
    Boolean,
    DateTime,
    String,
    Text,
    Integer,
    JSON,
    ForeignKey,
    CheckConstraint,
)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,

)

from ..core.database import Base


class Learner(Base):
    """User account information.

    Maps to the ``learners`` table in the database.
    """

    __tablename__ = "learners"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    email: Mapped[str] = mapped_column(
        String(255), unique=True, index=True, nullable=False
    )
    password_hash: Mapped[str] = mapped_column(
        String(255), nullable=False
    )
    name: Mapped[str | None] = mapped_column(String(100), nullable=True)
    role: Mapped[str] = mapped_column(
        String(20), default="learner", nullable=False
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    is_superuser: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )
    updated_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", onupdate="now()", nullable=False
    )
    last_login_at: Mapped[DateTime | None] = mapped_column(DateTime, nullable=True)
    refresh_token_version: Mapped[int] = mapped_column(
        Integer, default=0, nullable=False
    )

    __table_args__ = (
        CheckConstraint(
            "role IN ('learner', 'mentor', 'admin')",
            name="chk_learner_role",
        ),
    )

    # Relationships
    learner_profile: Mapped["LearnerProfile"] = relationship(
        "LearnerProfile", uselist=False, back_populates="learner"
    )
    quiz_attempts: Mapped[list["QuizAttempt"]] = relationship(
        "QuizAttempt", back_populates="learner"
    )
    mission_attempts: Mapped[list["MissionAttempt"]] = relationship(
        "MissionAttempt", back_populates="learner"
    )
    passport_entries: Mapped[list["PassportEntry"]] = relationship(
        "PassportEntry", back_populates="learner"
    )
    xp_history: Mapped[list["XPHistory"]] = relationship(
        "XPHistory", back_populates="learner"
    )
    ai_interactions: Mapped[list["AIInteraction"]] = relationship(
        "AIInteraction", back_populates="learner"
    )
    mentor_sessions: Mapped[list["MentorSession"]] = relationship(
        "MentorSession", back_populates="learner"
    )


class LearnerProfile(Base):
    """Extended learner profile information.

    Maps to the ``learner_profiles`` table in the database.
    """

    __tablename__ = "learner_profiles"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    experience_level: Mapped[str] = mapped_column(
        String(20), default="beginner", nullable=False
    )
    interests: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    career_goals: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    preferred_learning_approach: Mapped[str | None] = mapped_column(
        String(50), nullable=True
    )
    assessments_completed: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    onboarding_complete: Mapped[bool] = mapped_column(
        Boolean, default=False, nullable=False
    )
    weekly_commitment_hours: Mapped[int | None] = mapped_column(
        Integer, nullable=True
    )
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )
    updated_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", onupdate="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="learner_profile")


class QuizAttempt(Base):
    """Learner quiz submissions."""

    __tablename__ = "quiz_attempts"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    quiz_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("quizzes.id", ondelete="CASCADE"), nullable=False
    )
    score: Mapped[int] = mapped_column(Integer, nullable=False)
    status: Mapped[str] = mapped_column(
        String(20), default="pending", nullable=False
    )
    answers: Mapped[dict] = mapped_column(JSON, nullable=False)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="quiz_attempts")


class MissionAttempt(Base):
    """Learner mission attempts."""

    __tablename__ = "mission_attempts"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    mission_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("missions.id", ondelete="CASCADE"), nullable=False
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    status: Mapped[str] = mapped_column(
        String(20), default="in_progress", nullable=False
    )
    code_submissions: Mapped[dict] = mapped_column(JSON, nullable=False)
    test_results: Mapped[dict] = mapped_column(JSON, nullable=False)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="mission_attempts")


class PassportEntry(Base):
    """Verified skill evidence for Developer Passport."""

    __tablename__ = "passport_entries"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    entry_type: Mapped[str] = mapped_column(
        String(30), nullable=False
    )
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    evidence_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    verification_status: Mapped[str] = mapped_column(
        String(20), default="pending", nullable=False
    )
    verified_at: Mapped[DateTime | None] = mapped_column(DateTime, nullable=True)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="passport_entries")


class XPHistory(Base):
    """Gamification XP tracking."""

    __tablename__ = "xp_history"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    xp_awarded: Mapped[int] = mapped_column(Integer, nullable=False)
    xp_reason: Mapped[str] = mapped_column(String(200), nullable=False)
    source_type: Mapped[str] = mapped_column(String(30), nullable=False)
    source_id: Mapped[UUID | None] = mapped_column(UUID, nullable=True)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="xp_history")


class AIInteraction(Base):
    """AI Mentor interaction records."""

    __tablename__ = "ai_interactions"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    session_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("mentor_sessions.id", ondelete="CASCADE"), nullable=False
    )
    query_text: Mapped[str] = mapped_column(Text, nullable=False)
    response_text: Mapped[str] = mapped_column(Text, nullable=False)
    hint_level: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    context_metadata: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="ai_interactions")


class MentorSession(Base):
    """AI Mentor session state."""

    __tablename__ = "mentor_sessions"

    id: Mapped[UUID] = mapped_column(
        UUID(), primary_key=True, default=uuid.uuid4, unique=True
    )
    learner_id: Mapped[UUID] = mapped_column(
        UUID(), ForeignKey("learners.id", ondelete="CASCADE"), nullable=False
    )
    topic: Mapped[str] = mapped_column(String(200), nullable=False)
    hint_level: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", nullable=False
    )
    last_accessed_at: Mapped[DateTime] = mapped_column(
        DateTime, default="now()", onupdate="now()", nullable=False
    )

    # Relationships
    learner: Mapped["Learner"] = relationship("Learner", back_populates="mentor_sessions")