# CLAUDE.md - Agent Instructions

## Document Hierarchy
- **PRD.md**: Product Requirements Document - authoritative source for all product requirements
- **TRD.md**: Technical Requirements Document - authoritative source for all technical decisions
- **design.md**: UI/UX Design System - authoritative source for design specifications
- **architecture.md**: Architecture Document - authoritative source for system architecture
- **api.md**: API Design Document - authoritative source for API endpoints and contracts
- **database.md**: Database Document - authoritative source for database schema and relationships
- **roadmap.md**: Roadmap Document - authoritative source for phased implementation plan
- **features.md**: Features Document - authoritative source for feature priorities and status

## Agent Collaboration Protocol
1. **Document First**: Always consult documentation before making any changes
2. **One Agent Owns Implementation**: Only one agent should implement a feature at a time
3. **Review Before Implementation**: All agents must review relevant documentation before implementation
4. **No Architecture Changes Without Documentation**: Any architectural change must be documented in an ADR (Architecture Decision Record)
5. **Incremental Implementation**: Implement features in small, testable increments
6. **Testing Required**: All implementation must include appropriate tests
7. **Git Discipline**: Follow commit conventions and maintain clear commit history

## Rules for Agents
- **Read Documentation First**: Before making any changes, read the relevant documentation files
- **Respect Boundaries**: Do not modify files that belong to other agents' domains without permission
- **Report Conflicts**: If you find contradictions between documentation, report them immediately
- **Document Decisions**: When making implementation choices, document the rationale in comments
- **Follow Coding Standards**: Adhere to the coding standards defined in `coding-standards.md` (project root)
- **Commit Convention**: Use conventional commits format: `type(scope): description`
- **Branch Strategy**: Create feature branches for all new implementation work
- **Pull Requests**: All implementation work must go through pull requests for review

## Agent-Specific Instructions
- **AI Mentor Agent**: Focus on educational effectiveness, socratic questioning, and progressive hint delivery
- **Simulator Agent**: Focus on realistic engineering challenges and authentic codebases
- **Workspace Agent**: Focus on Monaco Editor integration and secure execution environments
- **Gamification Agent**: Focus on meaningful engagement metrics and achievement systems

## Reporting Protocol
- Report completed work with clear documentation of what was done
- Report blockers and assumptions made during implementation
- Report any contradictions or gaps in the documentation
- Use GitHub issues to track implementation tasks

This file points all agents to the authoritative project documentation and establishes the collaboration protocol.