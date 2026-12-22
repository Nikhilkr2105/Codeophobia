"""Database seeding entrypoint for Codeophobia.

Reads structured curriculum definitions from ``content/`` and seed payloads
from ``infrastructure/database/seeds/`` once SQLAlchemy models and Alembic
migrations are implemented.

TODO:
- Load SQLAlchemy async session from ``apps/api/app/core/database.py``.
- Validate content files against JSON schemas in ``content/*/schema.json``.
- Support idempotent upserts for academies, courses, roadmaps, quizzes,
  coding challenges, and simulator missions.
"""

from __future__ import annotations

import sys


def main() -> int:
    """Run database seeding (not yet implemented)."""
    print("seed_database.py: scaffold only — database models not yet implemented.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
