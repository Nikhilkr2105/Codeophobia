"""Security primitives scaffold (JWT, Argon2id hashing, RBAC guards).

Aligned with ``security.md`` and ADR 005.

TODO:
- Implement Argon2id password hashing and verification.
- Implement JWT creation/verification (15min access, 7day refresh with rotation).
- Implement RBAC dependency guards for ``learner``, ``mentor``, and ``admin`` roles.
"""

from __future__ import annotations
