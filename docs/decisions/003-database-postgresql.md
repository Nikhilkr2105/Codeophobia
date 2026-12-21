# ADR-003: PostgreSQL Database Selection

## Status
Accepted

## Context
The database selection impacts data integrity, query performance, scalability, and development velocity. We need a relational database that supports complex queries, ACID compliance, and can handle both structured and semi-structured data for the learning platform.

## Decision
Select **PostgreSQL** as the primary database with **Supabase** providing managed PostgreSQL, authentication, and storage services.

### Rationale
- **ACID Compliance**: Ensures data integrity for critical operations like quiz submissions and mission attempts
- **JSONB Support**: Allows flexible storage of semi-structured data like quiz answers, code submissions, and learner profiles
- **Mature Ecosystem**: Rich tooling, ORM support (SQLAlchemy), and extensive documentation
- **Supabase Integration**: Provides authentication, storage, and real-time capabilities out of the box
- **Scalability**: Handles growth from MVP through enterprise scale with read replicas and connection pooling
- **Developer Experience**: Excellent tooling including pgAdmin, psql, and GUI clients

## Alternatives Considered

### Option A: MySQL
- **Pros**: Mature, widely supported
- **Cons**: JSON support less robust than PostgreSQL, weaker ACID compliance in earlier versions
- **Verdict**: Rejected - PostgreSQL offers better JSONB capabilities and stronger data integrity

### Option B: MongoDB
- **Pros**: Flexible schema, good for document-oriented data
- **Cons**: Not ACID-compliant for multi-document transactions, complex joins required, less mature ORM support
- **Verdict**: Rejected - relational model is essential for course progressions, quizzes, and mission relationships

### Option C: Firebase
- **Pros**: Real-time capabilities, easy setup
- **Cons**: Not relational, limited SQL capabilities, vendor lock-in, pricing concerns at scale
- **Verdict**: Rejected - requires relational data model for course progressions and reporting

## Consequences

### Positive
- Strong data integrity with ACID compliance
- Flexible schema with JSONB columns for learner profiles and quiz answers
- Supabase provides authentication integration reducing custom code
- Read replicas and connection pooling support scaling
- Mature tooling ecosystem for development and monitoring

### Negative
- Requires careful schema design to optimize performance
- Potential for larger instance sizes as data grows
- Write-heavy operations may require tuning

### Mitigation Strategies
- Use connection pooling (PgBouncer) for high concurrency
- Design indexes strategically on frequently queried columns
- Implement data archiving for old records
- Monitor query performance regularly

## Related Decisions
- ADR-001: Modular Monolith architecture
- ADR-002: Next.js frontend selection
- ADR-005: Secure code execution strategy

## Open Questions
- At what scale should we implement read replicas?
- How should we handle database migrations across environments?

---

*Documented: 2026-12-22*