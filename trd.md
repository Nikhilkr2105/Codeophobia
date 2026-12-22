# Technical Requirements Document (TRD)

## Technical Overview
The AI-Powered Developer Learning & Engineering Simulation Ecosystem is built on a modular monorepo architecture with clear frontend/backend boundaries. The system prioritizes scalability, maintainability, and phased implementation while supporting an AI-driven adaptive learning experience.

## Architecture Principles
1. **Modular Monolith**: Single deployable unit with clearly separated modules, avoiding unnecessary microservices complexity
2. **Mobile-First**: All interfaces responsive and functional across device sizes
3. **API-First**: Versioned REST APIs with clear contracts between frontend and backend
4. **Database-First Design**: PostgreSQL as source of truth with TypeScript-safe schemas
5. **Incremental AI Integration**: Configurable LLM providers with versioned prompts
6. **Secure by Design**: Isolated code execution with strict resource boundaries

## Technology Decisions and Justification

### Frontend
- **Next.js 15+ with App Router**: Server-side rendering, static site generation, native `next.config.ts`, and API routes in one framework (compatible with React 18.3+)
- **React 18+**: Concurrent features, streaming, and improved performance
- **TypeScript**: Type safety across the entire codebase, reducing runtime errors
- **Tailwind CSS**: Utility-first styling with consistent design system
- **Framer Motion**: Smooth animations and micro-interactions
- **shadcn/ui**: Accessible, customizable component primitives
- **Monaco Editor**: Browser-based code editor component for the Developer Workspace

### Backend
- **Python 3.11+**: Mature ecosystem, excellent AI/ML library support
- **FastAPI**: Fast performance, automatic OpenAPI documentation, TypeScript-compatible with Pydantic
- **Pydantic**: Data validation, settings management, and JSON serialization
- **SQLAlchemy**: ORM with async support and migration capabilities

### Database
- **PostgreSQL**: Relational data model with ACID compliance, JSONB support for flexible schemas
- **Supabase**: Authentication, storage, and managed PostgreSQL service for faster initial deployment

### AI Integration
- **Provider-independent LLM layer**: Abstraction for multiple model providers (OpenAI, Anthropic, etc.)
- **Prompt versioning**: Track and rollback prompt changes
- **Usage and token tracking**: Monitor AI usage and costs
- **AI evaluation and observability**: Monitor effectiveness and quality

### Infrastructure
- **Docker**: Containerization for consistent development and deployment
- **Vercel**: Frontend deployment with zero-configuration preview deployments
- **GitHub Actions**: CI/CD pipeline for automated testing and deployment

## Frontend Architecture

### Feature-Based Organization
```
apps/web/
├── public/              # images, icons, illustrations, fonts
├── src/
│   ├── app/
│   │   ├── (marketing)/ # /, /about, /pricing
│   │   ├── (auth)/      # /login, /signup, /onboarding
│   │   ├── (dashboard)/ # /dashboard, /roadmap, /learn, /learn/[courseId], /workspace, /ai-mentor, /simulator, /achievements, /passport, /profile
│   │   ├── admin/       # /admin
│   │   └── api/health/  # /api/health
│   ├── components/      # ui, layout, dashboard, roadmap, learning, workspace, mentor, simulator, passport
│   ├── features/        # auth, onboarding, roadmaps, courses, assessments, ai-mentor, code-editor, gamification, simulator, developer-passport
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities and helpers
│   ├── services/        # Typed API service clients
│   ├── store/           # State management (Zustand or Context)
│   ├── types/           # Local TypeScript types
│   └── config/          # Frontend runtime configuration
└── tests/               # unit, e2e
```

### Key Frontend Modules
- **AdaptiveRoadmap**: Dynamic roadmap generation based on skill assessment
- **AIMentor**: AI Mentor component with socratic questioning interface
- **LearningHub**: Academy and course navigation
- **DeveloperWorkspace**: Monaco Editor integration and code execution
- **SimulatorMissions**: Engineering simulator challenge interface
- **DeveloperPassport**: Portfolio and achievement display

### State Management
- Global learner state with progress tracking
- AI session state for Mentor interactions
- Simulator mission state
- Form state across authentication, onboarding, and profile management

### Routing Structure
- `/`, `/about`, `/pricing` - Marketing pages
- `/login`, `/signup`, `/onboarding` - Authentication and onboarding
- `/dashboard` - Main hub with personalized content
- `/roadmap` - Adaptive learning roadmap
- `/learn`, `/learn/[courseId]` - Learning Hub and course player
- `/workspace` - Developer code workspace
- `/ai-mentor` - AI Mentor interface
- `/simulator` - Engineering simulator challenges
- `/achievements` - Gamification and badges
- `/passport` - Developer Passport view
- `/profile` - User profile management
- `/admin` - Admin portal (RBAC `admin`)

## Backend Architecture

### API Design
- **Versioned REST APIs**: `/api/v1/*` endpoint structure
- **OpenAPI 3.1 specification**: Automatic documentation generation
- **Request validation**: Pydantic models for all endpoints
- **Rate limiting**: Per-user and global rate limits
- **CORS configuration**: Secure cross-origin resource sharing

### Module Structure
```
apps/api/
├── app/
│   ├── main.py          # FastAPI entrypoint
│   ├── core/            # config, security, logging, database
│   ├── api/
│   │   ├── router.py    # Aggregated API v1 router
│   │   └── v1/          # auth, users, onboarding, roadmaps, courses, lessons, assessments, mentor, workspace, simulator, gamification, passport
│   ├── models/          # user, course, lesson, roadmap, assessment, progress, achievement, project
│   ├── schemas/         # user, course, roadmap, assessment, mentor, progress
│   ├── services/        # auth_service, roadmap_service, learning_service, assessment_service, progress_service, passport_service
│   ├── modules/         # adaptive_learning, ai_mentor, simulator, gamification
│   ├── repositories/    # Database access layer
│   ├── integrations/    # llm, supabase, youtube
│   ├── utils/           # Shared backend utilities
│   └── tests/           # Backend test suite (pytest)
└── migrations/          # Alembic migration directory
```

### Core Services
- **AdaptiveEngine**: Generates and updates personalized learning roadmaps based on performance
- **AIService**: Configurable LLM integration with prompt versioning and usage tracking
- **SimulatorService**: Manages engineering simulator missions, repository states, and evaluation
- **GamificationService**: Handles XP calculation, level progression, achievement unlocking
- **RepositoryService**: Manages practice repositories, licensing compliance, and code execution contexts

### Database Architecture

#### Entity Relationship Diagram
```
Learner ------------ has_many ----------- Profile
Learner ------------ has_many ----------- QuizAttempt
Learner ------------ has_many ----------- MissionAttempt
Learner ------------ has_many ----------- PassportEntry
Learner ------------ has_many ----------- XPHistory

Profile ------------ belongs_to ------- Learner
Profile ------------ has_many --------- CourseProgress

CourseProgress -------- belongs_to ----- Profile
CourseProgress -------- belongs_to ----- Academy

Academy -------------- has_many --------- Course
Academy -------------- has_many --------- Module

Course -------------- belongs_to -------- Academy
Course -------------- has_many ---------- Module
Course -------------- has_many ---------- Quiz

Module -------------- belongs_to -------- Course
Module -------------- has_many ---------- Lesson

Lesson -------------- belongs_to -------- Module
Lesson -------------- has_many ---------- QuizAttempt (through Module)

Quiz ----------------- belongs_to -------- Course
Quiz ----------------- has_many ---------- QuizAttempt

QuizAttempt ------------ belongs_to ------ Learner
QuizAttempt ------------ belongs_to ----- Quiz
QuizAttempt ------------ has_one -------- Score

Mission -------------- belongs_to -------- Simulator
Mission -------------- has_many ---------- MissionAttempt

MissionAttempt --------- belongs_to ------ Learner
MissionAttempt --------- belongs_to ----- Mission
MissionAttempt --------- has_one -------- PerformanceEvidence

PassportEntry ---------- belongs_to ---- Learner
PassportEntry ---------- has_one -------- VerificationStatus

XPHistory -------------- belongs_to ---- Learner
XPHistory -------------- belongs_to ----- Activity

AIIntervention --------- belongs_to ------ Learner
AIIntervention --------- has_one -------- SessionData

WorkspaceState --------- belongs_to ------ Learner
WorkspaceState --------- has_many ------- CodeSnapshot
```

#### Key Database Tables
- **learners**: User accounts, authentication status, profile data
- **profiles**: Extended learner information, skill levels, preferences
- **academies**: Learning academy definitions and metadata
- **courses**: Course structures within academies
- **modules**: Learning modules within courses
- **lessons**: Individual learning lessons with objectives
- **quizzes**: Assessment questions and correct answers
- **quiz_attempts**: User quiz submissions and results
- **academy_progress**: Per-learner course/module/lesson progress
- **simulators**: Engineering simulator definitions
- **missions**: Individual engineering challenges
- **mission_attempts**: User attempts at missions with state
- **passport_entries**: Verifiable evidence of skills and achievements
- **xp_history**: Gamification progression tracking
- **ai_interventions**: AI Mentor session records
- **workspace_states**: Developer workspace snapshots and states

#### Indexes and Performance
- Indexes on learner email for authentication lookup
- Indexes on profile skill_level for roadmap filtering
- Indexes on academy_progress for progress tracking queries
- Indexes on mission_attempts for performance analysis
- Partial indexes for active missions and recent activity

### API Design Specifications

#### Base URL Structure
```
BASE_URL: https://api.codeophobia.dev/api/v1
Authentication: Bearer JWT tokens
Content-Type: application/json
```

#### Standard Response Format
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "request_id": "uuid",
    "timestamp": "2024-01-01T00:00:00Z",
    "pagination": { ... }
  }
}
```

#### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "ERR_001",
    "message": "Human-readable error message",
    "details": { ... optional technical details ... }
  }
}
```

#### Key Endpoints

**Authentication**
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh JWT token
- `POST /auth/logout` - Revoke token

**Onboarding**
- `POST /onboarding/assessment` - Submit skill assessment
- `GET /onboarding/roadmap` - Get personalized roadmap
- `PUT /onboarding/profile` - Update learner profile

**Academies**
- `GET /academies` - List available academies
- `GET /academies/{id}` - Get academy details
- `GET /academies/{id}/roadmap` - Get course roadmap

**AI Mentor**
- `POST /ai_mentor/query` - Send query to AI Mentor
- `GET /ai_mentor/session/{id}` - Get Mentor session state
- `POST /ai_mentor/hint/{level}` - Request hint at specific level

**Workspace**
- `POST /workspace/save` - Save workspace state
- `GET /workspace/load` - Load workspace state

**Simulator**
- `GET /simulator/missions` - List available missions
- `POST /simulator/missions/{id}/start` - Start mission
- `POST /simulator/missions/{id}/submit` - Submit solution
- `GET /simulator/missions/{id}/progress` - Get mission progress

**Gamification**
- `GET /gamification/xp` - Get current XP and level
- `POST /gamification/achievement` - Unlock achievement
- `GET /gamification/leaderboard` - Get leaderboard data

**Passport**
- `GET /passport` - Get Developer Passport profile
- `POST /passport/entries` - Add verified achievement
- `GET /passport/export` - Export passport data

### Authentication and Authorization

#### JWT Configuration
- **Algorithm**: HS256 (HMAC with SHA256)
- **Secret key**: Environment variable, rotated periodically
- **Expiry**: 15 minutes access token, 7 days refresh token
- **Issuer**: codeophobia.dev *(placeholder — verify production domain before launch)*
- **Audience**: learner, mentor, simulator, passport

#### Role-Based Access Control
- **learner**: Access to own learning data, workspace, simulator missions
- **mentor**: Access to learner AI interactions, progress data
- **admin**: Full system access, user management, content moderation

#### Password Security
- **Hashing**: Argon2id or bcrypt with work factor
- **Minimum length**: 8 characters
- **Policy**: Uppercase, lowercase, number, special character

#### OAuth Integration
- **Google OAuth**: Primary social login option
- **GitHub OAuth**: For Developer Passport integration
- **Supabase Auth**: Managed authentication backend

### AI Integration Architecture

#### Provider-Independent LLM Layer
```
LLM Provider Abstraction Layer
├── OpenAI Provider (GPT-4, GPT-4o, GPT-4o mini)
├── Anthropic Provider (Claude 3.5, Claude 3)
├── Google Provider (Gemini)
└── Local/Custom Provider (future)

Each provider implements:
- generate_completion(prompt, context)
- count_tokens(messages)
- get_model_info()
- validate_response(response)
```

#### Prompt Versioning
- All AI prompts versioned with semantic versioning
- A/B testing capability for different prompt variations
- Rollback capability to previous prompt versions
- Usage analytics per prompt version

#### Usage and Token Tracking
- Per-request token counting and cost calculation
- Per-user monthly token limits
- Alert thresholds for budget management
- Usage reports for administrators

#### AI Evaluation and Observability
- Response quality scoring (1-5 scale)
- User satisfaction tracking
- Prompt effectiveness analytics
- Bias and safety monitoring
- Regular model performance reviews

### Coding Workspace Architecture

#### Monaco Editor Integration
- **Theme**: Custom dark/light mode compatible
- **Language Support**: Multiple programming languages with syntax highlighting
- **Extensions**: Built-in linting, formatting, and code intelligence
- **State Management**: Persistent workspace state with auto-save

#### Secure Code Execution Architecture
```
Code Execution Sandbox
├── Isolated filesystem namespace
├── Resource limits (CPU, memory, time)
├── Network isolation (no outbound access)
├── User code restrictions (no spawning processes)
├── Timeout enforcement (max execution time)
├── Output capture and validation
└── Audit logging of all executions

Execution Flow:
1. User submits code → Validation layer
2. Code packaged into execution context → Sandbox isolation
3. Code executes in isolated environment → Resource monitoring
4. Output captured and returned → Validation and formatting
5. Execution metadata logged → Audit trail
```

#### Git Integration (Phase 3+)
- Secure git operations within workspace
- Branch management for challenge states
- Commit history for progress tracking
- Pull request simulation capabilities

### Adaptive Learning Architecture

#### Skill Dependency Graph
```
Programming Fundamentals
├── HTML/CSS
│   └── React Fundamentals
│       ├── Component Architecture
│       ├── State Management
│       └── Routing
├── JavaScript
│   ├── ES6+ Features
│   ├── Async Patterns
│   └── TypeScript Basics
├── Backend Development
│   ├── APIs
│   │   ├── REST APIs
│   │   └── GraphQL Basics
│   ├── Databases
│   │   ├── SQL Fundamentals
│   │   └── ORM Basics
│   └── Full-Stack Integration
```

#### Knowledge-Gap Detection Algorithm
1. Pre-assessment: Initial skill evaluation
2. Topic mastery tracking: Per-lesson proficiency scores
3. Dependency validation: Ensure prerequisites met before advancement
4. Gap identification: Topics with low mastery scores
5. Recommendation engine: Targeted learning paths for gaps

#### Progress-Based Roadmap Updates
- Real-time recalculation after each quiz/completion
- Dynamic difficulty adjustment based on performance
- Revision recommendations for struggling topics
- Next-step suggestions considering learner goals

### Infrastructure

#### Docker Configuration
- **Development containers**: Consistent developer environment
- **Production containers**: Optimized for deployment
- **Service orchestration**: Docker Compose for local development
- **Multi-stage builds**: Reduced production image size

#### Deployment Strategy
- **Vercel**: Frontend deployment with preview environments
- **Render/Heroku**: Backend deployment options
- **CI/CD**: GitHub Actions for automated testing and deployment
- **Feature flags**: Gradual feature rollout capability

#### Scalability Considerations
- **Read replicas**: PostgreSQL read replicas for read-heavy operations
- **Connection pooling**: PgBouncer for database connection management
- **Cache layer**: Redis for session data and frequently accessed content
- **Horizontal scaling**: Stateless backend services for easy scaling

#### Performance Requirements
- **Page load**: <2 seconds for initial paint
- **API response**: <200ms for standard endpoints
- **AI Mentor response**: <3 seconds for socratic queries
- **Workspace load**: <1 second for Monaco Editor initialization
- **Simulator mission load**: <3 seconds for challenge presentation

### Security and Privacy

#### Data Protection
- **Encryption at rest**: PostgreSQL TDE or application-level encryption
- **Encryption in transit**: TLS 1.3 for all network communication
- **Data minimization**: Collect only essential learner data
- **Retention policies**: Defined data retention and deletion procedures

#### Privacy Compliance
- **GDPR compliance**: User data rights and export capabilities
- **COPPA compliance**: No knowingly collecting data from children under 13
- **FERPA compliance**: Educational data privacy protections

#### Security Measures
- **Input validation**: All user inputs validated against schemas
- **XSS prevention**: Content Security Policy and output encoding
- **CSRF protection**: Token-based CSRF protection for state-changing requests
- **Rate limiting**: Per-endpoint and global rate limiting
- **Audit logging**: Comprehensive logging of security-relevant events

### Monitoring and Logging

#### Logging Strategy
- **Structured logs**: JSON format with consistent fields
- **Correlation IDs**: Track requests across service boundaries
- **Error tracking**: Sentry or equivalent for error monitoring
- **Performance metrics**: Custom metrics for key user journeys

#### Monitoring Dashboards
- **User activity**: Active learners, session duration, feature usage
- **System health**: Service uptime, error rates, response times
- **AI usage**: Token consumption, AI interaction frequency
- **Performance**: API latency, database query performance

#### Alerting
- Error rate thresholds (>5% triggers alert)
- AI token budget alerts
- Database connection pool exhaustion
- Service availability checks

### Testing Requirements

#### Test Strategy
- **Unit tests**: Individual component and function testing
- **Integration tests**: API endpoint and database interaction testing
- **E2E tests**: Critical user journeys (onboarding, quiz completion, mission attempt)
- **Load tests**: API performance under concurrent user load
- **Security tests**: Vulnerability scanning and penetration testing

#### Test Coverage Targets
- **Backend**: 80% minimum line coverage
- **Frontend**: 70% minimum component coverage
- **Critical paths**: 95% coverage for onboarding, authentication, quiz completion

#### Test Data Management
- Factory patterns for test data generation
- Test database isolation per test suite
- Fixture cleanup after test execution
- Seeding scripts for consistent test data

### Deployment Strategy

#### Phase 1 (MVP) Deployment
- Vercel for frontend with custom domain
- Supabase for authentication and database
- Railway or Render for backend API
- Basic CI/CD pipeline

#### Phase 2 Deployment
- Additional staging environments
- Enhanced CI/CD with automated testing
- Feature flag system for gradual rollout

#### Phase 3+ Deployment
- Kubernetes or equivalent for orchestration
- Multiple availability zones
- Advanced caching strategy
- Blue-green deployment capability

#### Environment Configuration
- **Development**: Local Docker, direct database access
- **Staging**: Preview environments, limited user group
- **Production**: Full user deployment with monitoring

## Technical Risks

1. **AI Cost Management**: Uncontrolled token usage could exceed budget
   - Mitigation: Strict token tracking, usage alerts, model selection based on task complexity

2. **Code Execution Security**: Insecure sandbox escape could compromise system
   - Mitigation: Multiple isolation layers, regular security audits, limited execution permissions

3. **Copyright Compliance**: Third-party content licensing issues
   - Mitigation: Strict content vetting, creator partnerships, clear licensing terms

4. **Scalability of Adaptive Engine**: Complex roadmap generation for many users
   - Mitigation: Caching strategies, pre-computed roadmap variants, incremental updates

5. **Database Performance**: Growth in quiz attempts and mission data
   - Mitigation: Strategic indexing, read replicas, data archiving policies

## Unresolved Decisions

1. **Primary AI Provider**: OpenAI vs Anthropic vs multi-provider abstraction
   - Status: Evaluating based on cost, capability, and provider relationships

2. **Monaco vs Full VS Code**: Editor component scope and capabilities
   - Status: Monaco sufficient for MVP, VS Code integration considered for Phase 3

3. **Repository Licensing Model**: How to manage practice repository licensing
   - Status: Requires legal review, considering Creative Commons and custom licenses

4. **Gamification Scaling**: Leaderboard design for global vs regional groups
   - Status: Deferred to Phase 4, initial implementation with opt-in leaderboards

5. **Offline Functionality**: PWA capabilities for offline learning
   - Status: Phase 2 consideration, MVP requires constant connectivity