# Architecture Document

## Overview
The AI-Powered Developer Learning & Engineering Simulation Ecosystem is built on a modular monorepo architecture with clear separation of concerns. The system is designed to support phased implementation while maintaining scalability and maintainability.

## Key Architectural Components

### 1. Modular Monorepo Structure
- **Root Level**: codeophobia/
- **Apps**: 
  - `web` (Next.js frontend)
  - `api` (FastAPI backend)
- **Packages**: 
  - `shared-types`: Shared TypeScript interfaces and types
  - `ui`: UI components and design system
  - `config`: Configuration management
  - `validation`: Input validation schemas
- **Content**: 
  - `academies`: Learning academy definitions
  - `courses`: Course structures
  - `roadmaps`: Learning path definitions
  - `quizzes`: Assessment content
  - `coding-challenges`: Practical coding exercises
  - `simulator-missions`: Engineering simulator scenarios
- **Infrastructure**: 
  - `docker`: Docker configurations and images
  - `database`: Database schema and migration scripts
  - `deployment`: Deployment configurations

### 2. Frontend Architecture (Next.js App Router)
- **Feature-based organization** with clear separation of concerns
- **Key directories**:
  - `src/app/`: App Router route groups (`(marketing)`, `(auth)`, `(dashboard)`), `admin/`, `api/health/`
  - `src/components/`: Reusable UI components organized by domain
  - `src/features/`: Feature-sliced modules
  - `src/lib/`: Utilities and helpers
  - `src/store/`: State management (Zustand/Context)
  - `src/types/`: Shared TypeScript interfaces
- **Monaco Editor integration** for code workspace
- **Responsive design** with Tailwind CSS utility classes
- **Accessibility-first** approach with proper ARIA attributes

### 3. Backend Architecture (FastAPI)
- **Modular router structure** with dedicated modules for each domain
- **Core services**:
  - `adaptive_engine.py`: Learning roadmap adaptation logic
  - `ai_service.py`: AI integration layer with provider abstraction
  - `simulator_service.py`: Engineering simulator operations
  - `gamification_service.py`: XP and achievement tracking
  - `repository_service.py`: Practice repository management
- **Database access layer** with SQLAlchemy ORM
- **Pydantic schemas** for request/response validation
- **OpenAPI 3.1 specification** for automatic documentation

### 4. Database Architecture (PostgreSQL)
- **Relational model** with well-defined entity relationships
- **Key tables**:
  - `learners`: User accounts and profiles
  - `academies`: Learning academy definitions
  - `courses`: Course structures within academies
  - `modules`: Learning modules
  - `lessons`: Individual lessons with objectives
  - `quizzes`: Assessment questions
  - `quiz_attempts`: User quiz submissions
  - `missions`: Engineering simulator challenges
  - `mission_attempts`: User attempts at missions
  - `passport_entries`: Verifiable skill evidence
  - `xp_history`: Gamification progression tracking
- **Indexing strategy** for performance optimization
- **Connection pooling** with PgBouncer

### 5. API Design
- **Versioned REST API** at `/api/v1/`
- **Standard response format** with success flag, data, and meta
- **Error handling** with consistent error codes and messages
- **Authentication**: JWT-based with refresh tokens
- **Rate limiting** for all endpoints
- **OpenAPI documentation** generation

### 6. AI Integration Layer
- **Provider-independent abstraction** for multiple LLM providers
- **Prompt versioning** with semantic versioning
- **Usage tracking** for token consumption and cost management
- **Observability** for AI performance monitoring

### 7. Secure Code Execution Architecture
- **Multi-layer isolation**:
  - Filesystem namespace isolation
  - Resource limits (CPU, memory, time)
  - Network isolation (no outbound access)
  - Process execution restrictions
  - Timeout enforcement
  - Output validation and sanitization
- **Audit logging** of all execution events
- **Sandboxed execution environment** separate from main application

### 8. Adaptive Learning Engine
- **Skill dependency graph** modeling prerequisite relationships
- **Knowledge gap detection** algorithm
- **Dynamic roadmap updates** based on performance
- **Revision recommendations** for struggling topics
- **Next-step suggestions** based on learner goals

### 9. Gamification System
- **XP system** with level progression
- **Achievement badges** for milestone completion
- **Mission-based learning** with challenge tracking
- **Leaderboards** with opt-in visibility
- **Learning streaks** and continuous engagement metrics

### 10. Developer Passport System
- **Verifiable portfolio** of practical work
- **Skill evidence** from projects, challenges, and simulator missions
- **Assessment results** and code review history
- **Public shareable profile** with clear verification status
- **Integration** with GitHub for portfolio linking

## System Interactions Diagram

```
+----------------+       +----------------+       +-----------------+
|   Frontend     |<----->|   API Gateway  |<----->|   Backend Services|
| (Next.js)      |       | (FastAPI)      |       | (Python)        |
+----------------+       +----------------+       +-----------------+
        |                         |                       |
        |                         |                       |
        v                         v                       v
+----------------+       +----------------+       +-----------------+
|  Monaco Editor |       |  AI Mentor     |       |  Adaptive Engine |
|  Workspace     |       |  Service       |       |  Service        |
+----------------+       +----------------+       +-----------------+
        |                         |                       |
        v                         v                       v
+----------------+       +----------------+       +-----------------+
| Developer Passport |   |  Engineering  |   |  Secure Code     |
|  Service         |   |  Simulator    |   |  Execution       |
+----------------+       +----------------+   +-----------------+
```

## Technology Stack Summary

| Layer | Technology | Reason |
|-------|------------|--------|
| Frontend | Next.js 15+, React 18.3+, TypeScript 5.6+, Tailwind CSS 3.4+, Monaco Editor | Modern framework with excellent DX, component-based architecture, native `next.config.ts` support, and editor integration |
| Backend | Python 3.11+, FastAPI, Pydantic, SQLAlchemy | High performance, automatic API docs, type safety, and ORM capabilities |
| Database | PostgreSQL with Supabase | Relational model with ACID compliance, JSONB support, and managed services |
| AI | Provider-independent LLM abstraction layer | Future-proofing for multiple model providers |
| Infrastructure | Docker, Vercel, GitHub Actions | Containerization, zero-config deployment, and CI/CD pipeline |

## Deployment Strategy

### Phase 1 (MVP)
- **Frontend**: Vercel with custom domain
- **Backend**: Railway or Render for FastAPI
- **Database**: Supabase (PostgreSQL + Auth)
- **CI/CD**: GitHub Actions for automated testing and deployment

### Phase 2+
- **Staging environments** for testing new features
- **Feature flags** for gradual rollout
- **Kubernetes** or equivalent for advanced orchestration
- **Multi-region deployment** for scalability

### Phase 3+
- **Multi-tenant support** for educational institutions
- **Custom domain support** for enterprise customers
- **Advanced caching strategies** for high-traffic scenarios

## Key Design Decisions

1. **Modular Monolith**: Chose modular monolith over microservices to avoid unnecessary complexity for initial phases while maintaining clear module boundaries.

2. **Next.js with App Router**: Selected for its integrated routing, server components, and API routes, providing a good balance between flexibility and convention.

3. **FastAPI**: Chosen for its high performance, automatic OpenAPI documentation, and Python ecosystem maturity.

4. **PostgreSQL**: Relational database chosen for structured data, ACID compliance, and JSONB support for flexible schemas.

5. **Provider-independent AI layer**: Designed to support multiple LLM providers (OpenAI, Anthropic, Google, etc.) with versioned prompts.

6. **Secure code execution**: Implemented sandboxed execution with multiple isolation layers to prevent malicious code from affecting the main system.

7. **Adaptive learning engine**: Built to dynamically update learning paths based on performance data and skill dependencies.

## Open Questions and Decisions

1. **Primary AI Provider**: Still evaluating between OpenAI, Anthropic, or multi-provider abstraction approach.

2. **Editor Choice**: Currently using Monaco Editor, but considering VS Code integration for deeper editor capabilities in later phases.

3. **Repository Licensing**: Need to determine how to manage practice repository licensing (Creative Commons, custom licenses, etc.).

4. **Gamification Scaling**: Leaderboard design for global vs regional groups needs definition.

5. **Offline Functionality**: PWA capabilities for offline learning are planned but deferred to Phase 2.

## Next Steps

1. Finalize ADR documentation in `/docs/decisions/`
2. Create detailed API endpoint specifications in `/docs/api.md`
3. Develop database schema diagrams in `/docs/database.md`
4. Create UI component specifications in `/docs/features.md`
5. Establish coding standards and guidelines in `/docs/coding-standards.md`

This architecture provides a solid foundation for the phased implementation of the AI-Powered Developer Learning & Engineering Simulation Ecosystem, with clear separation of concerns and scalable design principles.