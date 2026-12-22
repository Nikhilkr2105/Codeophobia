# Contributing Guide

## Introduction
Thank you for your interest in contributing to the AI-Powered Developer Learning & Engineering Simulation Ecosystem. This guide explains how to contribute code, documentation, and ideas to the project.

## Code of Conduct
All contributors are expected to follow our code of conduct. Be respectful, inclusive, and constructive in all interactions.

## Getting Started

### Prerequisites
- **Node.js**: 18+ with pnpm
- **Python**: 3.11+
- **Docker**: For local development environment
- **Git**: For version control

### Repository Setup
1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `pnpm install`
4. Set up environment variables: Copy `.env.example` to `.env` and fill in values
5. Start local services: `docker-compose up -d`
6. Verify setup: `pnpm run dev` should start both frontend and backend

## Contribution Process

### Step 1: Find an Issue
- Browse open issues on GitHub
- Look for issues labeled "good first issue" if you're new
- Comment on the issue to express interest before starting work

### Step 2: Create a Branch
Create a feature branch from `develop`:
```bash
git checkout develop
git checkout -b feature/your-feature-name
```

### Step 3: Implement Your Change
- Follow coding standards defined in coding-standards.md
- Write tests for all new functionality
- Update documentation if needed
- Keep changes focused and atomic

### Step 4: Test Your Changes
- Run all relevant tests
- Ensure linting passes
- Verify type checking passes

### Step 5: Submit a Pull Request
- Push your branch: `git push origin feature/your-feature-name`
- Open a PR against the `develop` branch
- Fill out the PR template completely
- Link to related issue
- Request review from maintainers

### Step 6: Address Review Feedback
- Respond to reviewer comments promptly
- Make requested changes
- Push updates to the same branch
- CI will re-run on each push

### Step 7: Merge
- After approval and passing CI, a maintainer will merge your PR
- Delete your feature branch after merge

## Pull Request Template

### Description
Brief description of what this PR does and why.

### Related Issue
Link to the GitHub issue this PR addresses.

### Changes Made
- List specific changes made
- Files created/modified

### Testing
- How you tested your changes
- Test results
- Any manual testing performed

### Documentation
- Documentation files updated (if any)
- New documentation created (if any)

### Checklist
- [ ] Code follows coding standards
- [ ] Tests included and passing
- [ ] Documentation updated
- [ ] No unrelated files modified

## Commit Convention

Use conventional commits format:
```
type(scope): description

[optional body]

[optional footer]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, missing semi colons, etc.)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to build process, auxiliary tools, libraries, etc.

### Scopes
Examples: `auth`, `onboarding`, `ai-mentor`, `workspace`, `simulator`, `gamification`, `passport`, `infra`

### Example
```
feat(onboarding): add skill assessment endpoint

Add POST /onboarding/assessment endpoint for learner skill evaluation.

Closes #123
```

## Documentation Contributions

### Where to Document
- **User-facing changes**: Update prd.md, features.md
- **Technical changes**: Update trd.md, architecture.md, api.md, database.md
- **New features**: Create new ADR in docs/decisions/ if architectural change
- **API changes**: Update api.md
- **Design changes**: Update design.md

### Documentation Standards
- Use clear, concise language
- Include examples where helpful
- Keep documentation up-to-date with code changes
- Follow markdown formatting standards

## Issue Reporting

### Bug Reports
Include:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details

### Feature Requests
Include:
- Clear description of the feature
- Use case and motivation
- Proposed solution
- Alternatives considered

### Security Issues
Report security issues to security@codeophobia.dev *(placeholder — verify domain ownership before launch)*
Do not create public issues for security vulnerabilities.

## Community

### Channels
- GitHub Issues: Bug reports and feature requests
- GitHub Discussions: General questions and ideas
- Pull Requests: Code contributions

### Getting Help
- Check existing documentation first
- Search closed issues for similar questions
- Ask in GitHub Discussions if needed

## Recognition

Contributors are recognized in:
- Release notes
- CONTRIBUTORS.md (maintained by maintainers)
- Project documentation

Thank you for contributing!