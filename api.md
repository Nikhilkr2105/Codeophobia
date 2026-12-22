# API Design Document

## API Overview
The API is a versioned RESTful service following OpenAPI 3.1 standards, providing structured access to all platform functionality. All endpoints return consistent JSON responses with success status, data payload, and metadata.

## Base URL
```
https://api.codeophobia.dev/api/v1
```

## Authentication
### JWT Authentication
- **Scheme**: Bearer token in Authorization header
- **Token Structure**: 
  - Access Token: 15-minute lifespan, HS256 signed
  - Refresh Token: 7-day lifespan, stored securely
- **Endpoints**:
  - `POST /auth/register` - Register new user (requires email, password)
  - `POST /auth/login` - Authenticate user (returns access + refresh tokens)
  - `POST /auth/refresh` - Exchange refresh token for new access token
  - `POST /auth/logout` - Revoke tokens (blacklist refresh token)
  - `GET /auth/me` - Get current user profile (requires valid access token)

### Role-Based Access Control
- **Roles**:
  - `learner`: Access to own data, limited API operations
  - `mentor`: Access to learner progress, AI interactions
  - `admin`: Full system access, user management, content moderation

### Security Measures
- **HTTPS only**: All communication encrypted in transit
- **Rate limiting**: 100 requests/minute per user, 1000 requests/minute globally
- **Input validation**: All parameters validated against Pydantic schemas
- **CORS configuration**: Restricted to approved domains
- **Audit logging**: All authentication events logged with user ID and IP

## Standard Response Format
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "request_id": "uuid4",
    "timestamp": "2024-01-01T00:00:00Z",
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100
    }
  }
}
```

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "ERR_001",
    "message": "Human-readable error message",
    "details": { ... }
  }
}
```

## Error Codes
| Code | Description |
|------|-------------|
| ERR_001 | Validation error |
| ERR_002 | Authentication failed |
| ERR_003 | Resource not found |
| ERR_004 | Invalid request method |
| ERR_005 | Rate limit exceeded |
| ERR_006 | Internal server error |

## API Versioning
- **Current Version**: v1
- **Versioning Strategy**: URL path (`/api/v1/`)
- **Deprecation Policy**: 
  - Minor version updates (patch) are backward compatible
  - Major version updates require migration guide
  - Deprecation timeline: 6 months notice before removal

## Key Endpoints

### Authentication
- `POST /auth/register` - Create new user account
  - Request: { email, password, name }
  - Response: 201 Created { user_id, email }
- `POST /auth/login` - Authenticate user
  - Request: { email, password }
  - Response: 200 OK { access_token, refresh_token, user }
- `POST /auth/refresh` - Get new access token
  - Request: { refresh_token }
  - Response: 200 OK { access_token }

### Onboarding
- `POST /onboarding/assessment` - Submit skill assessment
  - Request: { assessment_data }
  - Response: 200 OK { assessment_id, initial_roadmap }
- `GET /onboarding/roadmap/{user_id}` - Get personalized learning roadmap
  - Response: 200 OK { roadmap_items, progress }
- `PUT /onboarding/profile` - Update learner profile
  - Request: { profile_data }
  - Response: 200 OK { updated_profile }

### Academies
- `GET /academies` - List available academies
  - Response: 200 OK { academies: [ { id, name, description } ] }
- `GET /academies/{id}` - Get academy details
  - Response: 200 OK { id, name, modules, courses }
- `GET /academies/{id}/roadmap` - Get course roadmap
  - Response: 200 OK { modules: [ { id, name, lessons } ] }

### AI Mentor
- `POST /ai_mentor/query` - Send query to AI Mentor
  - Request: { query_text, context }
  - Response: 200 OK { response_text, context_updated }
- `GET /ai_mentor/session/{session_id}` - Get Mentor session state
  - Response: 200 OK { messages, metadata }

### Workspace
- `POST /workspace/save` - Save workspace state
  - Request: { workspace_state }
  - Response: 200 OK { saved_state_id }
- `GET /workspace/load` - Load workspace state
  - Request: { state_id }
  - Response: 200 OK { workspace_state }

### Simulator
- `GET /simulator/missions` - List available missions
  - Response: 200 OK { missions: [ { id, title, description } ] }
- `POST /simulator/missions/{id}/start` - Start mission
  - Response: 200 OK { mission_state }
- `POST /simulator/missions/{id}/submit` - Submit solution
  - Request: { code_solution }
  - Response: 200 OK { result, feedback, score }

### Gamification
- `GET /gamification/xp` - Get XP and level
  - Response: 200 OK { xp, level, progress }
- `POST /gamification/achievement` - Unlock achievement
  - Request: { achievement_id }
  - Response: 200 OK { status, earned_at }

### Passport
- `GET /passport` - Get Developer Passport profile
  - Response: 200 OK { profile, achievements, missions }
- `POST /passport/entries` - Add verified achievement
  - Request: { entry_data }
  - Response: 201 Created { entry_id, status }

## Request Validation
All requests must be validated using Pydantic schemas. Example schema for login:
```python
class LoginRequest(BaseModel):
    email: EmailStr
    password: str
```

## Response Validation
All responses use Pydantic models for consistency. Example response model:
```python
class ApiResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    meta: dict
```

## Error Handling
- **401 Unauthorized**: Invalid or missing authentication
- **403 Forbidden**: Insufficient permissions for role
- **404 Not Found**: Resource does not exist
- **422 Unprocessable Entity**: Validation error
- **500 Internal Server Error**: Unhandled server error

## Documentation
- **OpenAPI Specification**: Generated automatically from code using FastAPI
- **API Keys**: Not used; JWT-based authentication only
- **Sandbox Mode**: All endpoints support a `X-Sandbox-Mode` header for testing

## API Evolution
- **Backward Compatibility**: All minor version updates maintain compatibility
- **Deprecation Process**: 
  1. Deprecate endpoint in v1.1 (6 months notice)
  2. Remove in v1.2 (after 6 months)
  3. Maintain documentation during deprecation period
- **Version Support**: Support v1 for 24 months after v2 release

## Testing
- **Unit Tests**: 90%+ coverage for core endpoints
- **Integration Tests**: All critical user journeys
- **Contract Tests**: Verify request/response schemas
- **Performance Tests**: 95th percentile response time < 200ms

This document serves as the authoritative source for all API design decisions and implementation requirements.