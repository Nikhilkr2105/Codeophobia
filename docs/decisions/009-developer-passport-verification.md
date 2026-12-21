# ADR-009: Developer Passport Verification Strategy

## Status
Accepted

## Context
The Developer Passport system needs to provide verifiable evidence of learner skills while distinguishing between self-reported achievements and platform-verified results. The verification mechanism is critical for maintaining trust and credibility with employers and other stakeholders.

## Decision
Implement a **tiered verification system** with clear distinction between self-reported and platform-verified achievements.

### Verification Tiers

#### Tier 1: Self-Reported
- User manually adds projects, accomplishments, or skills
- Clearly marked as "self-reported" in public profile
- No independent verification by platform
- Good for: Personal portfolios, early learning stage

#### Tier 2: Platform-Verified
- Evidence validated through platform systems
- Includes: Completed simulator missions, quiz passing records, code review history from platform
- Displayed with verification badge/icon
- Requires: Mission completion records, assessment results, or system-verified data

#### Tier 3: External Verification
- Third-party validated achievements
- Includes: Certifications from partner platforms, employer code reviews, accredited course completions
- Displayed with external verification indicators
- Requires: Third-party documentation and platform integration

### Verification Display

#### Public Profile Format
```
Skill: Python Programming
Level: Intermediate
Verification: Platform-Verified ✓
Evidence: 3 completed simulator missions, 5 quizzes passed with 85%+ scores

Skill: Git Version Control
Level: Beginner
Verification: Self-Reported
Evidence: User-reported project experience
```

### Data Model

#### passport_entries Table (from database.md)
- verification_status: "verified", "pending", "rejected"
- verified_at: Timestamp of verification
- entry_type: "project", "challenge", "mission", "assessment"

### Verification Workflow
1. User adds achievement to passport
2. System automatically marks as "pending" if evidence is system-generated
3. System marks as "self-reported" if user manually entered data
4. Admin or system can upgrade to "verified" based on evidence
5. Public profile displays appropriate verification level

## Alternatives Considered

### Option A: Universal Verification
- **Description**: All achievements automatically verified through system
- **Verdict**: Rejected - overly resource-intensive and may not be possible for all achievement types

### Option B: Self-Reporting Only
- **Description**: All achievements are self-reported, no verification system
- **Verdict**: Rejected - undermines passport credibility and employer trust

### Option C: Tiered Verification (Chosen)
- **Description**: Three-tier system with clear distinctions
- **Verdict**: Accepted - balances credibility with implementation feasibility

## Consequences

### Positive
- Clear distinction between self-reported and verified achievements
- Maintains credibility with employers and stakeholders
- Flexible system that accommodates different types of evidence
- Transparent verification levels displayed publicly

### Negative
- Requires administration or automated processes for verification
- May discourage some users from pursuing verified achievements
- System complexity for managing verification states

### Mitigation Strategies
- Automate verification where possible (mission completion, quiz results)
- Provide clear criteria for what qualifies for each verification level
- Regular audits to ensure verification integrity
- Educate users on value of verified vs self-reported achievements

## Related Decisions
- ADR-001: Modular Monolith architecture
- System 8: Developer Passport

## Open Questions
- What automated verification processes can be implemented initially?
- How to handle verification for third-party certifications?
- What is the administrative overhead for verification workflows?

---

*Documented: 2026-12-22*