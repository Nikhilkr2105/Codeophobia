# ADR-005: Supabase Authentication Selection

## Status
Accepted

## Context
The authentication system impacts user security, development speed, and integration with other platform features. We need a solution that handles user registration, login, password reset, OAuth, and session management securely.

## Decision
Use **Supabase** for authentication, storage, and managed PostgreSQL services.

### Rationale
- **Managed Authentication**: Handles registration, login, password reset, OAuth (Google, GitHub), and session management
- **Integrated with PostgreSQL**: Authentication data lives in the same database, simplifying queries and foreign key relationships
- **Row Level Security (RLS)**: Database-level security policies ensure users can only access their own data
- **Magic Links**: Passwordless authentication option for improved user experience
- **Reduced Development Time**: No need to build and maintain custom authentication system
- **Security Best Practices**: Argon2id password hashing, JWT tokens, rate limiting included

## Alternatives Considered

### Option A: Custom Authentication (FastAPI + SQLAlchemy)
- **Pros**: Full control, no vendor dependency
- **Cons**: Must implement password hashing, JWT, OAuth, rate limiting, security audits
- **Verdict**: Rejected - high development and maintenance overhead for founding team

### Option B: Auth0
- **Pros**: Enterprise-grade, extensive features, multiple identity providers
- **Cons**: Expensive at scale, separate service from database, additional integration layer
- **Verdict**: Rejected - Supabase provides sufficient features at lower cost

### Option C: Firebase Authentication
- **Pros**: Easy integration, multiple providers
- **Cons**: Not integrated with PostgreSQL, vendor lock-in, pricing concerns
- **Verdict**: Rejected - need tight integration with our relational database

## Consequences

### Positive
- Reduced development time for authentication
- Built-in OAuth providers (Google, GitHub)
- Row Level Security for data protection
- Integrated with PostgreSQL database
- Magic link passwordless option
- Audit logging built-in

### Negative
- Vendor dependency on Supabase
- Additional cost as user base grows
- Less control over authentication internals
- Need to understand Supabase's security model

### Mitigation Strategies
- Document Supabase authentication configuration
- Implement refresh token rotation
- Use RLS policies consistently across all tables
- Plan migration path away from Supabase if needed

## Related Decisions
- ADR-003: PostgreSQL database selection (Supabase provides managed PostgreSQL)
- ADR-004: FastAPI backend selection

## Open Questions
- Whether to implement custom OAuth providers beyond Google and GitHub
- How to handle account linking (same email, different auth providers)

---

*Documented: 2026-12-22*