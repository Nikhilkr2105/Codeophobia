"""Initial migration for Codeophobia authentication and onboarding system.

Revision ID: d3d3036d-8600-40a0-977e-fef35121c7ce
Revises:
Create Date: 2026-12-26 00:00:00.000000

"""
from __future__ import annotations

import json as _json

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = "d3d3036d-8600-40a0-977e-fef35121c7ce"
down_revision = None
branch_labels = None
depends_on_table = None


def upgrade() -> None:
    # Create learners table
    op.create_table(
        "learners",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("email", sa.String(255), unique=True, index=True, nullable=False),
        sa.Column("password_hash", sa.String(255), nullable=False),
        sa.Column("name", sa.String(100), nullable=True),
        sa.Column("role", sa.String(20), nullable=False, server_default="learner"),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default="true"),
        sa.Column("is_superuser", sa.Boolean(), nullable=False, server_default="false"),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
        sa.Column("updated_at", sa.DateTime(), nullable=False, onupdate=sa.text("now()")),
        sa.Column("last_login_at", sa.DateTime(), nullable=True),
        sa.Column("refresh_token_version", sa.Integer(), nullable=False, server_default="0"),
        sa.CheckConstraint("role IN ('learner', 'mentor', 'admin')", name="chk_learner_role"),
    )

    # Create learner_profiles table
    op.create_table(
        "learner_profiles",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), unique=True, nullable=False),
        sa.Column("experience_level", sa.String(20), nullable=False, server_default="beginner"),
        sa.Column("interests", sa.JSON(), nullable=False, server_default='[]'),
        sa.Column("career_goals", sa.JSON(), nullable=False, server_default='[]'),
        sa.Column("preferred_learning_approach", sa.String(50), nullable=True),
        sa.Column("assessments_completed", sa.JSON(), nullable=False, server_default='[]'),
        sa.Column("onboarding_complete", sa.Boolean(), nullable=False, server_default="false"),
        sa.Column("weekly_commitment_hours", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
        sa.Column("updated_at", sa.DateTime(), nullable=False, onupdate=sa.text("now()")),
    )

    # Create quiz_attempts table
    op.create_table(
        "quiz_attempts",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("quiz_id", sa.UUID(), sa.ForeignKey("quizzes.id", ondelete="CASCADE"), nullable=False),
        sa.Column("score", sa.Integer(), nullable=False),
        sa.Column("status", sa.String(20), nullable=False, server_default="pending"),
        sa.Column("answers", sa.JSON(), nullable=False, server_default='{}'),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
    )

    # Create mission_attempts table
    op.create_table(
        "mission_attempts",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("mission_id", sa.UUID(), sa.ForeignKey("missions.id", ondelete="CASCADE"), nullable=False),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("status", sa.String(20), nullable=False, server_default="in_progress"),
        sa.Column("code_submissions", sa.JSON(), nullable=False, server_default='{}'),
        sa.Column("test_results", sa.JSON(), nullable=False, server_default='{}'),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
    )

    # Create passport_entries table
    op.create_table(
        "passport_entries",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("entry_type", sa.String(30), nullable=False),
        sa.Column("title", sa.String(200), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("evidence_url", sa.String(500), nullable=True),
        sa.Column("verification_status", sa.String(20), nullable=False, server_default="pending"),
        sa.Column("verified_at", sa.DateTime(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
    )

    # Create xp_history table
    op.create_table(
        "xp_history",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("xp_awarded", sa.Integer(), nullable=False),
        sa.Column("xp_reason", sa.String(200), nullable=False),
        sa.Column("source_type", sa.String(30), nullable=False),
        sa.Column("source_id", sa.UUID(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
    )

    # Create ai_interactions table
    op.create_table(
        "ai_interactions",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("session_id", sa.UUID(), sa.ForeignKey("mentor_sessions.id", ondelete="CASCADE"), nullable=False),
        sa.Column("query_text", sa.Text(), nullable=False),
        sa.Column("response_text", sa.Text(), nullable=False),
        sa.Column("hint_level", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("context_metadata", sa.JSON(), nullable=False, server_default='{}'),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
    )

    # Create mentor_sessions table
    op.create_table(
        "mentor_sessions",
        sa.Column("id", sa.UUID(), primary_key=True, default=sa.text("uuid_generate_v4()")),
        sa.Column("learner_id", sa.UUID(), sa.ForeignKey("learners.id", ondelete="CASCADE"), nullable=False),
        sa.Column("topic", sa.String(200), nullable=False),
        sa.Column("hint_level", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("active", sa.Boolean(), nullable=False, server_default="true"),
        sa.Column("created_at", sa.DateTime(), nullable=False, server_default=sa.text("now()")),
        sa.Column("last_accessed_at", sa.DateTime(), nullable=False, onupdate=sa.text("now()")),
    )


def downgrade() -> None:
    op.drop_table("mentor_sessions")
    op.drop_table("ai_interactions")
    op.drop_table("xp_history")
    op.drop_table("passport_entries")
    op.drop_table("quiz_attempts")
    op.drop_table("mission_attempts")
    op.drop_table("learner_profiles")
    op.drop_table("learners")