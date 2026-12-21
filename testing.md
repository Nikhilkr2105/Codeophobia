# Testing Document

## Testing Philosophy
The AI-Powered Developer Learning & Engineering Simulation Ecosystem requires comprehensive testing to ensure reliability, security, and quality across all eight core systems. Testing must be integrated into the development workflow, not added as an afterthought.

## Test Strategy

### Test Pyramid
```
    /  E2E  \      <- Few E2E tests for critical user journeys
   /----------\
  /  Integration \  <- API and database integration tests
 /----------------\
/  Unit Tests      \ <- Many unit tests for fast feedback
/--------------------\
```

### Test Types
1. **Unit Tests**: Individual components and functions in isolation
2. **Integration Tests**: API endpoints, database interactions, service layer
3. **End-to-End Tests**: Critical user journeys through the full stack
4. **Load Tests**: API performance under concurrent user load
5. **Security Tests**: Vulnerability scanning and penetration testing

## Backend Testing

### Framework and Tools
- **Test Runner**: pytest
- **Fixtures**: pytest fixtures for database, services, and API clients
- **HTTP Client**: httpx with AsyncClient for API testing
- **Database**: Test database with transaction rollback for isolation
- **Mocking**: unittest.mock for external services (AI providers, Supabase)

### Test Structure
```
apps/api/tests/
├── unit/
│   ├── test_adaptive_engine.py
│   ├── test_gamification_service.py
│   ├── test_ai_service.py
│   ├── test_simulator_service.py
│   └── ...
├── integration/
│   ├── test_auth_endpoints.py
│   ├── test_onboarding_endpoints.py
│   ├── test_academies_endpoints.py
│   ├── test_quiz_endpoints.py
│   ├── test_simulator_endpoints.py
│   ┟── ...
├── e2e/
│   ├── test_onboarding_journey.py
│   ├── test_learning_journey.py
│   ├── test_mission_journey.py
│   └── ...
└── conftest.py
```

### Unit Test Standards
- Test names: `test_<function_name>_<scenario>`
- One assertion concept per test
- Use fixtures for shared test data
- Mock all external dependencies
- Target: 80%+ line coverage

### Integration Test Standards
- Test complete API request/response cycles
- Use test database with seeded data
- Verify status codes, response format, and error handling
- Test authentication and authorization for each endpoint
- Target: All endpoints covered

### Example Integration Test
```python
async def test_register_user_success(client):
    response = await client.post("/api/v1/auth/register", json={
        "email": "test@example.com",
        "password": "SecurePass123!",
        "name": "Test User"
    })
    assert response.status_code == 201
    assert response.json()["data"]["email"] == "test@example.com"
```

## Frontend Testing

### Framework and Tools
- **Test Runner**: Jest
- **Testing Library**: React Testing Library (RTL)
- **E2E**: Playwright for browser automation
- **Mocking**: MSW (Mock Service Worker) for API mocking
- **Accessibility**: jest-axe for accessibility testing

### Test Structure
```
apps/web/tests/
├── components/
│   ├── dashboard.test.tsx
│   ├── roadmap.test.tsx
│   ├── ai-mentor.test.tsx
│   ├── workspace.test.tsx
│   └── ...
├── hooks/
│   ├── use-auth.test.ts
│   ├── use-progress.test.ts
│   └── ...
├── e2e/
│   ├── onboarding.spec.ts
│   ├── learning.spec.ts
│   └── mission.spec.ts
└── utils/
    ├── test-utils.tsx
    └── mocks/
```

### Component Test Standards
- Test behavior, not implementation details
- Use semantic queries (getByRole, getByLabelText)
- Mock API calls with MSW
- Test loading, error, and success states
- Target: 70%+ component coverage

### Example Component Test
```typescript
describe('Dashboard', () => {
  it('displays user progress after loading', async () => {
    render(<Dashboard />)
    
    expect(await screen.findByRole('progressbar')).toBeInTheDocument()
    
    expect(screen.getByText('Learning Progress')).toBeInTheDocument()
    expect(screen.getByText('45% Complete')).toBeInTheDocument()
  })
})
```

## Critical Path Testing

### Critical Paths Requiring 95%+ Coverage
1. **Authentication**: Registration, login, token refresh, password reset
2. **Onboarding**: Assessment submission, roadmap generation
3. **Quiz Completion**: Quiz submission, scoring, progress update
4. **Mission Attempt**: Mission start, code submission, test execution
5. **Passport Entry**: Evidence creation, verification status updates

### E2E Test Scenarios
- **New user journey**: Register → onboarding → dashboard → first lesson
- **Learning journey**: Dashboard → academy → lesson → quiz → progress update
- **AI Mentor journey**: Question asked → socratic response → hint progression
- **Mission journey**: Mission list → mission start → code edit → submit → results
- **Passport journey**: Complete mission → passport entry created → public profile view

## AI Testing

### AI Service Testing
- **Prompt Testing**: Verify prompts produce expected response types
- **Response Validation**: Validate response format and safety
- **Mock Providers**: Mock LLM responses for deterministic tests
- **Usage Tracking**: Verify token counting and cost calculation

### AI Mentor Behavior Testing
- **Socratic Behavior**: Verify AI asks questions rather than giving solutions
- **Hint Progression**: Verify hints progress from Level 1 to Level 4
- **Independent Thinking Mode**: Verify solution generation is restricted
- **Context Awareness**: Verify learning context influences responses

## Test Data Management

### Fixtures and Factories
- **Factory Pattern**: Use factories for test data generation
- **Fixtures**: pytest fixtures for reusable test setups
- **Seeds**: Database seed scripts for consistent test data

### Test Database
- **Isolation**: Each test suite uses isolated test database
- **Cleanup**: Automatic cleanup after each test execution
- **Seeding**: Consistent seed data across all test environments

## CI/CD Integration

### Test Pipeline
1. **Linting**: ruff/eslint on all changed files
2. **Type Checking**: mypy for Python, tsc for TypeScript
3. **Unit Tests**: Run all unit tests with coverage reporting
4. **Integration Tests**: Run against local test database
5. **E2E Tests**: Run against preview deployment
6. **Security Scanning**: Dependency and code scanning

### Coverage Requirements
- **Backend**: 80% minimum line coverage
- **Frontend**: 70% minimum component coverage
- **Critical Paths**: 95% coverage for authentication, onboarding, quiz completion
- **New Code**: All new code requires tests before merge

### Blocking Rules
- Tests must pass before merge
- Coverage must not decrease
- Linting must pass
- Type checking must pass

## Performance Testing

### Load Testing
- **Tool**: k6 or Locust
- **Scenarios**: Simulate concurrent users for key operations
- **Targets**: 
  - 95th percentile response time < 200ms for standard endpoints
  - AI Mentor responses < 3 seconds
  - System sustains 1000 concurrent users

### Performance Budgets
- **Frontend bundle size**: < 200KB initial bundle
- **Lighthouse scores**: Performance > 90, Accessibility > 95
- **API response**: < 200ms p95 for standard operations

## Testing Best Practices

1. **Test Early**: Write tests alongside implementation, not after
2. **Test Behavior**: Focus on what the code does, not how it does it
3. **Isolate Tests**: Each test should be independent and order-agnostic
4. **Mock Externals**: Never hit real external services in tests
5. **Test Data**: Use factories and fixtures for consistent test data
6. **Review Tests**: Tests are reviewed with the same rigor as production code

## Test Environment Strategy

| Environment | Purpose | Data | Test Types |
|-------------|---------|------|------------|
| Local | Developer testing | Seeded test data | Unit, integration |
| CI | Automated testing | Fresh seeded data | All test types |
| Staging | Pre-production testing | Anonymized production-like data | E2E, load |
| Production | Live system | Real data | Monitoring only |

This testing document establishes the quality standards for the platform. All code must meet these testing requirements before deployment.