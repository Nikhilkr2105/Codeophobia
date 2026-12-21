# ADR-007: Secure Code Execution Strategy

## Status
Accepted

## Context
The Engineering Simulator system requires code execution capabilities for learners to practice coding challenges. We need a secure execution architecture that prevents malicious code from affecting the primary system while still providing a functional learning environment.

## Decision
Implement **multi-layer sandboxed code execution** with isolated filesystem namespace, resource limits, network isolation, and output validation.

### Architecture

#### Sandboxed Execution Environment
```
Code Execution Sandbox
├── Isolated filesystem namespace
├── Resource limits (CPU, memory, time)
├── Network isolation (no outbound access)
├── Process execution restrictions
├── Timeout enforcement (max execution time)
└── Output capture and validation
```

### Execution Flow
1. User submits code → Validation layer checks for disallowed operations
2. Code packaged into execution context → Sandbox isolation
3. Code executes in isolated environment → Resource monitoring
4. Output captured and returned → Validation and formatting
5. Execution metadata logged → Audit trail

### Resource Limits
- **CPU Time**: 5 seconds maximum
- **Memory**: 512MB maximum allocation
- **Execution Time**: 10 seconds wall clock time
- **Output Size**: 1MB maximum output
- **Network Access**: Completely blocked (no outbound connections)

### Disallowed Operations
- System process spawning
- Network connections (outbound)
- File system writes outside sandbox
- Environment variable access beyond permitted set
- Signal handling beyond standard

### Supported Operations
- Standard library imports only
- Basic input/output operations
- Mathematical calculations
- String manipulation
- Basic data structures

## Alternatives Considered

### Option A: Direct Code Execution (No Sandbox)
- **Pros**: Full functionality, easy implementation
- **Cons**: Major security risk, potential system compromise
- **Verdict**: Rejected - unacceptable security risk for production system

### Option B: Single Isolation Layer (e.g., Docker only)
- **Pros**: Simpler implementation
- **Cons**: Single point of failure, less granular control
- **Verdict**: Rejected - need multiple isolation layers for defense in depth

### Option C: Multi-Layer Sandboxing (Chosen)
- **Pros**: Defense in depth, multiple barriers to exploitation
- **Cons**: Increased complexity, potential performance overhead
- **Verdict**: Accepted - necessary for production code execution

## Consequences

### Positive
- Secure code execution environment
- Resource limits prevent runaway code
- Audit logging enables monitoring and debugging
- Network isolation prevents data exfiltration
- Clear boundary between learner code and platform

### Negative
- Limited functionality for advanced code challenges
- Learning curve for sandbox configuration
- Debugging sandbox issues can be complex
- Some legitimate code patterns may be blocked

### Mitigation Strategies
- Provide clear error messages when operations blocked
- Maintain allowlist of safe imports
- Regular security audits of sandbox configuration
- Document known limitations for learners

## Related Decisions
- ADR-001: Modular Monolith architecture
- ADR-004: FastAPI backend selection

## Open Questions
- What resource limits are appropriate for different difficulty levels?
- How to handle code that requires specific Python packages?
- Whether to allow external package installation within sandbox (Phase 3+)

---

*Documented: 2026-12-22*