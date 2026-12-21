# Database Document

## Database Overview
The platform uses PostgreSQL as its primary relational database, with Supabase providing managed PostgreSQL, authentication, and storage services. All data access is performed through SQLAlchemy ORM with proper connection pooling.

## Database Schema

### Entity Relationship Overview

```
LEARNER
  ├── LEARNER_PROFILE (1:1)
  ├── QUIZ_ATTEMPT (many)
  ├── MISSION_ATTEMPT (many)
  ├── PASSPORT_ENTRY (many)
  ├── XP_HISTORY (many)
  └── AI_INTERVENTION (many)

ACADEMY
  ├── COURSE (many, 1:many)
  │   ├── MODULE (many)
  │   │   └── LESSON (many)
  │   ├── QUIZ (many, via course)
  │   └── COURSE_PROGRESS (many, per learner)
  └── COURSE_PROGRESS (per learner)

SIMULATOR
  ├── MISSION (1:many)
  │   └── MISSION_ATTEMPT (per learner)
  └── SIMULATOR_STATE (per learner)

PASSION
  ├── PASSPORT_ENTRY (verified evidence)
```

## Detailed Table Definitions

### 1. learners
Stores user account information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique user identifier |
| email | VARCHAR(255) | Unique Index | User email address |
| password_hash | VARCHAR(255) | | Argon2id hash of password |
| name | VARCHAR(100) | | Display name |
| role | VARCHAR(20) | Default: 'learner' | System role (learner, mentor, admin) |
| is_active | BOOLEAN | Default: True | Account activation status |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |
| updated_at | TIMESTAMP | Auto-update | Last update timestamp |
| refresh_token_version | INTEGER | Default: 0 | Token rotation version |

### 2. learner_profiles
Stores extended learner profile information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique profile identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| experience_level | VARCHAR(20) | | Beginner, Intermediate, Advanced, Expert |
| interests | JSONB | | Array of technical interests |
| career_goals | JSONB | | Array of career goals |
| preferred_learning_approach | VARCHAR(50) | | Self-paced, structured, gamified |
| assessments_completed | JSONB | | Assessment completion metadata |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |
| updated_at | TIMESTAMP | Auto-update | Last update timestamp |

### 3. academies
Stores learning academy definitions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique academy identifier |
| name | VARCHAR(100) | | Academy display name |
| description | TEXT | | Academy description |
| order | INTEGER | | Display order |
| is_active | BOOLEAN | Default: True | Active status |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 4. courses
Stores course definitions within academies.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique course identifier |
| academy_id | UUID | Foreign Key → academies.id | Links to academy |
| title | VARCHAR(200) | | Course title |
| description | TEXT | | Course description |
| order | INTEGER | | Display order |
| is_published | BOOLEAN | Default: False | Published status |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 5. modules
Stores learning modules within courses.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique module identifier |
| course_id | UUID | Foreign Key → courses.id | Links to course |
| title | VARCHAR(200) | | Module title |
| description | TEXT | | Module description |
| order | INTEGER | | Display order |
| content_type | VARCHAR(20) | | 'video', 'quiz', 'assignment', 'challenge' |

### 6. lessons
Stores individual lessons within modules.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique lesson identifier |
| module_id | UUID | Foreign Key → modules.id | Links to module |
| title | VARCHAR(200) | | Lesson title |
| content_type | VARCHAR(20) | | 'video', 'text', 'code', 'interactive' |
| description | TEXT | | Lesson description |
| order | INTEGER | | Display order |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 7. quizzes
Stores quiz definitions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique quiz identifier |
| course_id | UUID | Foreign Key → courses.id | Links to course |
| title | VARCHAR(200) | | Quiz title |
| description | TEXT | | Quiz description |
| questions_count | INTEGER | | Expected question count |
| is_required | BOOLEAN | Default: True | Required for completion |

### 8. quiz_attempts
Stores learner quiz submissions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique attempt identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| quiz_id | UUID | Foreign Key → quizzes.id | Links to quiz |
| score | INTEGER | | Score obtained (0-100) |
| status | VARCHAR(20) | | passed, failed, pending |
| answers | JSONB | | Question-answer pairs |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 9. missions
Stores engineering simulator mission definitions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique mission identifier |
| title | VARCHAR(200) | | Mission title |
| description | TEXT | | Mission description |
| repo_url | VARCHAR(500) | | Practice repository URL |
| repo_license | VARCHAR(100) | | License for practice repository |
| estimated_time_minutes | INTEGER | | Expected duration |
| difficulty | VARCHAR(20) | | easy, medium, hard |
| is_active | BOOLEAN | Default: True | Active status |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 10. mission_attempts
Stores learner mission attempts.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique attempt identifier |
| mission_id | UUID | Foreign Key → missions.id | Links to mission |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| status | VARCHAR(20) | | in_progress, completed, failed |
| code_submissions | JSONB | | Submitted code solutions |
| test_results | JSONB | | Test execution results |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 11. passport_entries
Stores verified skill evidence for Developer Passport.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique entry identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| entry_type | VARCHAR(30) | | project, challenge, mission, assessment |
| title | VARCHAR(200) | | Entry title |
| description | TEXT | | Entry description |
| evidence_url | VARCHAR(500) | | URL to proof/evidence |
| verification_status | VARCHAR(20) | | verified, pending, rejected |
| verified_at | TIMESTAMP | | Verification timestamp |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 12. xp_history
Stores gamification XP tracking.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique entry identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| xp_awarded | INTEGER | | XP points awarded |
| xp_reason | VARCHAR(200) | | Reason for XP award |
| source_type | VARCHAR(30) | | quiz, mission, challenge, achievement |
| source_id | UUID | | Related resource identifier |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |
### 13. ai_interactions

Stores AI Mentor interaction records linking learners to mentor sessions and queries.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique interaction identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| session_id | UUID | Foreign Key → mentor_sessions.id | Links to AI Mentor session |
| query_text | TEXT | | User's query to AI Mentor |
| response_text | TEXT | | AI Mentor's response |
| hint_level | INTEGER | | Hint level used (1-4) |
| context_metadata | JSONB | | Additional context metadata |
| created_at | TIMESTAMP | Default: now() | Creation timestamp |

### 14. mentor_sessions

Stores AI Mentor session state.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | Primary Key | Unique session identifier |
| learner_id | UUID | Foreign Key → learners.id | Links to learner |
| topic | VARCHAR(200) | | Session topic |
| hint_level | INTEGER | Default: 1 | Current hint level |
| active | BOOLEAN | Default: True | Session active status |
| created_at | TIMESTAMP | Default: now() | Session creation timestamp |
| last_accessed_at | TIMESTAMP | Default: now() | Last access timestamp |

## Database Indexes

### Performance Indexes
- **learners**: idx_learners_email (unique), idx_learners_role
- **learner_profiles**: idx_learner_profiles_learner_id (unique)
- **quiz_attempts**: idx_quiz_attempts_learner_id (created_at), idx_quiz_attempts_quiz_id
- **mission_attempts**: idx_mission_attempts_learner_id, idx_mission_attempts_status
- **academy_progress**: idx_academy_progress_learner_id, idx_academy_progress_progress_percent

### Constraints
- Foreign keys with ON DELETE CASCADE for child records
- UNIQUE constraints where appropriate (email, profile per learner)
- CHECK constraints for valid enum values

## Migration Strategy
- **Alembic** for database migrations
- **Versioned migrations**: One migration per schema change
- **Data migrations**: Separate from schema migrations
- **Rollback support**: Each migration has a downgrade path
- **Migration history**: All applied migrations tracked in `alembic_version` table

## Connection Management
- **Connection pooling**: PgBouncer for transaction mode pooling
- **Connection limits**: 10-20 connections per service instance
- **SSL**: Required for all connections in production
- **Backup**: Automated daily backups with 30-day retention
- **Read replicas**: For read-heavy queries in production

## Data Flow for Key Operations

### Quiz Submission Flow
1. User submits quiz attempt via API
2. Backend validates request, saves quiz_attempt record
3. Score computed from answers and question metadata
4. Quiz attempt status updated to passed/failed
5. XP awarded based on performance
6. Progress updated for related modules/courses
7. Response returned to frontend with updated state

### Mission Attempt Flow
1. User starts mission via API
2. Mission state initialized with repository context
3. User edits code in workspace and submits
4. Code executed in isolated sandbox
5. Test results captured and evaluated
6. Mission status updated based on test results
7. XP and passport entries updated based on performance

## Database Schema Evolution
- **Backward compatibility**: Schema changes must not break existing clients
- **Versioned migrations**: Alembic migration files with revision identifiers
- **Feature flags for schema changes**: Use feature flags for gradual rollout of new columns
- **Data migration strategy**: Handle data transformations separately

This database design supports all eight core systems with a relational model that handles complex relationships while maintaining performance through proper indexing and connection management.