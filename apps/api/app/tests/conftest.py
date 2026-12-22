"""Shared pytest configuration and fixtures scaffold.

TODO:
- Add async test client fixture (``httpx.AsyncClient``) wrapping ``app.main:app``.
- Add isolated test database session fixture with transaction rollback.
- Add mock fixtures for LLM providers and Supabase Auth per ``testing.md``.
"""

from __future__ import annotations
