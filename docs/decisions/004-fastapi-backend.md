# ADR-004: FastAPI Backend Selection

## Status
Accepted

## Context
The backend framework selection impacts API development speed, performance, type safety, and developer experience. We need a framework that integrates well with Python's AI/ML ecosystem, provides automatic API documentation, and supports async operations.

## Decision
Select **FastAPI** as the backend framework with **Python 3.11+**, **Pydantic** for data validation, and **SQLAlchemy** as the ORM.

### Rationale
- **Automatic OpenAPI Documentation**: Interactive API docs generated automatically, reducing documentation overhead
- **Type Safety**: Pydantic models provide runtime data validation and IDE autocomplete
- **Async Support**: Native async/await support for I/O operations and AI model calls
- **Performance**: Starlette-based, among the fastest Python frameworks
- **Python AI Ecosystem**: Seamless integration with AI/ML libraries (OpenAI, Anthropic, LangChain, etc.)
- **Developer Experience**: Excellent automatic validation, dependency injection, and testing utilities

## Alternatives Considered

### Option A: Django REST Framework
- **Pros**: Batteries included, admin interface, mature ecosystem
- **Cons**: Heavier framework, more overhead, slower startup, less async-native
- **Verdict**: Rejected - FastAPI is lighter and better suited for our API-first architecture

### Option B: Flask
- **Pros**: Simple, flexible, large ecosystem
- **Cons**: No built-in validation, no async support, manual API documentation
- **Verdict**: Rejected - FastAPI provides better developer experience out of the box

### Option C: Express.js / Node.js
- **Pros**: JavaScript/TypeScript full-stack, large ecosystem
- **Cons**: Less mature AI/ML integration compared to Python
- **Verdict**: Rejected - Python is better suited for AI integration requirements

## Consequences

### Positive
- Automatic API documentation with Swagger UI
- Type-safe request/response validation with Pydantic
- Async support for AI model calls and database operations
- Fast request handling
- Easy testing with pytest and httpx

### Negative
- Smaller ecosystem compared to Django
- Less built-in functionality (admin, auth) - requires custom implementation or third-party packages
- Learning curve for developers new to async Python

### Mitigation Strategies
- Use Supabase for authentication instead of building custom auth
- Follow FastAPI best practices for project structure
- Use dependency injection for testability

## Related Decisions
- ADR-001: Modular Monolith architecture
- ADR-003: PostgreSQL database selection

## Open Questions
- Whether to use SQLAlchemy async or sync session
- How to structure API versioning in URL path

---

*Documented: 2026-12-22*