# AGENTS.md - Agent Collaboration Guide

This document establishes how AI agents should work together on this project. It establishes the documentation hierarchy, implementation rules, and collaboration protocol.

## Documentation Authority

### Primary Documentation
- **prd.md** - Product Requirements Document (product vision, requirements, user stories)
- **trd.md** - Technical Requirements Document (technical decisions, architecture principles)
- **design.md** - UI/UX Design System (colors, typography, components, layout)
- **architecture.md** - Architecture Document (system design, components, interactions)
- **api.md** - API Design Document (endpoints, authentication, response formats)
- **database.md** - Database Document (schema, tables, relationships)
- **roadmap.md** - Roadmap Document (phased implementation plan)
- **features.md** - Features Document (feature priorities, status, dependencies)

### Secondary Documentation
- **coding-standards.md** - Coding standards and guidelines
- **security.md** - Security requirements and practices
- **testing.md** - Testing strategy and requirements
- **deployment.md** - Deployment strategy and infrastructure
- **contributing.md** - Contribution guidelines
- **changelog.md** - Change log
- **architecture_summary.md** - Architecture summary and phase overview

## Core Rules

### 1. Documentation-First Development
Before implementing any feature:
1. Read all relevant documentation files
2. Understand the feature requirements and acceptance criteria
3. Plan implementation against the documented architecture
4. Implement only what is documented

### 2. Inspect Before Editing
Always inspect the repository before making changes:
- Read existing files in the relevant directory
- Understand the current implementation patterns
- Check for existing components or services that should be reused
- Never duplicate existing functionality

### 3. No Undocumented Architecture Changes
Any change to system architecture must be documented:
- Create an Architecture Decision Record (ADR) in `/docs/decisions/`
- Update the relevant architecture documentation
- Get approval from the project architect before proceeding

### 4. No Unrelated File Modifications
- Only modify files directly related to your assigned task
- Do not refactor unrelated code as part of a feature implementation
- Do not modify files belonging to other agents' domains without explicit permission

### 5. No Duplication
- Before creating a new component, check if an existing one serves the same purpose
- Before creating a new service, verify no existing service covers that domain
- Reuse existing utilities, hooks, and components where possible

### 6. Incremental Implementation
- Implement features in small, testable increments
- Each increment should be independently testable
- Do not attempt to build entire systems at once
- Build incrementally against documented specifications

### 7. Testing Requirements
- All implementation must include appropriate tests
- Unit tests for individual components and functions
- Integration tests for API endpoints and database interactions
- End-to-end tests for critical user journeys
- Minimum coverage: 80% backend, 70% frontend, 95% critical paths

### 8. Git and Commit Discipline
- Create feature branches for all new work: `feature/feature-name`
- Use conventional commit format: `type(scope): description`
- Commit messages must be descriptive and reference related documentation
- All work must go through pull requests for review
- Never commit directly to main branch

### 9. Reporting Completed Work
When completing work, report:
- What was implemented
- Which documentation files were referenced
- Any assumptions made during implementation
- Any blockers encountered
- Which files were created or modified
- Test results and coverage

### 10. Identifying Assumptions and Blockers
- Document all assumptions explicitly
- Report blockers immediately with detailed context
- Suggest solutions when reporting blockers
- Update documentation when assumptions are proven incorrect

### 11. Agent Handoffs
When handing off tasks to another agent:
- Provide clear documentation of what was completed
- List any remaining work or pending decisions
- Reference all relevant documentation sections
- Explain any assumptions made
- Document any blockers or risks identified

### 12. Avoiding Conflicting Edits
- Only one agent should own implementation of a given feature at a time
- Other agents may independently review or suggest changes
- Use feature branches to isolate work
- Resolve merge conflicts before submitting pull requests
- Communicate clearly about which features each agent is working on

## Agent Roles

| Agent Type | Primary Responsibility | Key Documentation |
|------------|----------------------|-------------------|
| Architecture Agent | System architecture, design decisions | architecture.md, trd.md |
| Frontend Agent | UI implementation, components | design.md, prd.md |
| Backend Agent | API implementation, services | api.md, database.md, trd.md |
| AI Agent | AI Mentor, adaptive learning | trd.md, architecture.md |
| Simulator Agent | Engineering simulator features | prd.md, architecture.md |
| QA Agent | Testing, quality assurance | testing.md |

## Implementation Process

1. **Read Documentation**: Read all relevant documentation files
2. **Plan Implementation**: Document your implementation plan
3. **Create Feature Branch**: `git checkout -b feature/feature-name`
4. **Implement Incrementally**: Build small, testable pieces
5. **Write Tests**: Include tests for all new functionality
6. **Update Documentation**: If implementation reveals documentation gaps
7. **Submit Pull Request**: Request review from project architect
8. **Address Review Feedback**: Incorporate reviewer feedback
9. **Merge**: After approval, merge to main branch

This document serves as the single source of truth for agent collaboration on this project.