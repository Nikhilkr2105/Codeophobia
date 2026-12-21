# Coding Standards

## Language and Framework Standards

### Backend (Python)
- **Python version**: 3.11+
- **Style Guide**: PEP 8 with black formatting
- **Line length**: 88 characters max
- **Type Hints**: Required for all public functions and methods
- **Imports**: Grouped as (standard library, third-party, local) with no blank lines between groups

### Frontend (TypeScript/React)
- **TypeScript**: Strict mode enabled
- **React**: Functional components with hooks
- **ESLint**: Recommended configuration with custom rules
- **Prettier**: For formatting, single quotes, semicolons

## Code Organization Standards

### Repository Structure
- Follow the structure defined in architecture.md
- Each module should have a clear responsibility boundary
- Shared code goes in appropriate packages (shared-types, ui, config, validation)

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Variables | camelCase | `userName` |
| Functions | camelCase | `getUserProfile()` |
| Classes | PascalCase | `UserProfile` |
| Interfaces | PascalCase | `UserProfile` |
| Type aliases | PascalCase | `UserId` |
| Constants | UPPER_SNAKE_CASE | `MAX_REQUESTS` |
| Files | kebab-case | `auth-service.ts` |
| Directories | kebab-case | `adaptive-engine` |

### Documentation Standards
- All public functions must have docstrings in Python or JSDoc comments in TypeScript
- Complex logic must include inline comments explaining the "why"
- Public APIs must have type definitions in shared-types package
- Architecture decisions must be documented in ADRs

## Backend Specific Standards

### FastAPI
- Use Pydantic models for all request/response validation
- Async for all I/O operations (database, HTTP, AI calls)
- Router organization by domain
- Use dependency injection for shared dependencies
- All endpoints must be versioned and documented in OpenAPI

### SQLAlchemy
- Use declarative base class pattern
- Define relationships explicitly
- Use proper cascade settings
- All queries should use indexes (documented in database.md)
- Migrations must follow Alembic conventions

### Security
- All sensitive data must be encrypted in transit (TLS)
- Passwords must be hashed with Argon2id
- All SQL queries must use parameterized queries
- Input validation must happen at API boundary

## Frontend Specific Standards

### React
- Function components only (no class components)
- Use hooks for state and side effects
- Custom hooks must start with "use" prefix
- Component props must be typed
- No default props in TypeScript (use default parameter values)

### Styling
- Use Tailwind CSS utility classes
- Follow design system spacing and color tokens
- No inline styles unless absolutely necessary
- Ensure responsive design at all breakpoints

### Accessibility
- All interactive elements must be keyboard accessible
- ARIA labels for non-standard interactive elements
- Minimum contrast ratio of 4.5:1 for text
- Focus visible styles required

## Testing Standards

### Backend
- pytest for Python tests
- Unit tests for each function
- Integration tests for API endpoints
- 80% minimum coverage target
- Test naming: `test_<function_name>`

### Frontend
- Jest + React Testing Library
- 70% minimum component coverage
- Test IDs for all interactive elements
- Mock external dependencies

## Git Standards

### Commit Messages
Use conventional commits format:
```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, no logic change)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding or correcting tests
- `chore`: Maintenance tasks

Scopes:
- `auth`, `onboarding`, `ai-mentor`, `workspace`, `simulator`, `gamification`, `passport`, `infra`, etc.

### Branch Naming
- `feature/feature-name`
- `fix/bug-name`
- `docs/documentation-name`

## Code Review Standards

### Review Checklist
- Does the code follow the standards?
- Are tests included and passing?
- Is the code well-documented?
- Does the change align with the architecture?
- Are there any security concerns?

### PR Requirements
- All PRs must have at least one approval
- CI must pass (tests, linting, type checking)
- Description must explain what and why
- Link to related documentation and issues

## Tools and Configuration
- **Pre-commit hooks**: Enforce formatting and linting
- **CI Pipeline**: GitHub Actions with linting, testing, and type checking
- **Formatters**: black (Python), prettier (TypeScript)
- **Linters**: flake8/ruff (Python), eslint (TypeScript)