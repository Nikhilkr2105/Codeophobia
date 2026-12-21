# ADR-008: Gamification Scaling Strategy

## Status
Accepted

## Context
The Gamification Engine needs to support XP, levels, achievements, badges, and potentially leaderboards as the platform grows. The design must balance engagement with the core goal of actual learning and skill development.

## Decision
Design gamification to reward **actual learning and demonstrated ability**, not merely passive consumption or time spent. Initial implementation will use **opt-in leaderboards** rather than global rankings.

### Design Principles
- **Meaningful Rewards**: XP and achievements should correlate with skill demonstration
- **No Punishment for Breaks**: Learning streaks should not penalize users for taking breaks
- **Opt-In Leaderboards**: Users choose whether to participate in rankings
- **Progress Focus**: Emphasize personal progress over competition
- **Transparent Scoring**: Clear criteria for how XP and levels are calculated

### XP Award Criteria
- **Quiz Completion**: Awarded only when quiz passed (not attempted)
- **Mission Completion**: Awarded for completing engineering simulator missions
- **Challenge Solved**: Awarded for solving coding challenges
- **Streak Maintenance**: Awarded for consecutive days of learning (without penalty for breaks)
- **AI Mentor Interaction**: Awarded for engaging with AI Mentor to solve problems

### Level Progression
- **Level Formula**: Base XP required increases exponentially per level
- **Level Display**: Shows progress bar and next level milestone
- **Badge Unlocking**: Specific achievements unlock visual badges

### Leaderboard Design
- **Phase 1**: No leaderboards (focus on personal progress)
- **Phase 2**: Opt-in leaderboards by skill level (Beginner/Intermediate/Advanced)
- **Phase 3**: Regional groupings with user consent
- **Phase 4**: Global opt-in leaderboards with anonymized usernames

### Avoided Features
- **Penalty Systems**: No point deduction for taking breaks or missing days
- **Time-Based Metrics**: No rewards simply for time spent on platform
- **Forced Competition**: All leaderboards are opt-in

## Alternatives Considered

### Option A: Heavy Competition Focus
- **Description**: Mandatory leaderboards, daily/weekly rankings, rewards for top performers
- **Verdict**: Rejected - contradicts principle of not punishing learners for breaks and may discourage slower learners

### Option B: Purely Participation-Based
- **Description**: Rewards simply for time spent, daily logins, participation
- **Verdict**: Rejected - contradicts principle of rewarding demonstrated ability over passive consumption

### Option C: Balanced Approach (Chosen)
- **Description**: Rewards for achievements, opt-in leaderboards, progression focus
- **Verdict**: Accepted - balances engagement with educational goals

## Consequences

### Positive
- Encourages meaningful engagement with platform
- Clear criteria for XP and level progression
- No penalty for taking breaks or learning at own pace
- Opt-in competition respects user preferences
- Alignment with core learning goals

### Negative
- Less immediate competition for users who enjoy leaderboards
- Requires careful design to ensure rewards feel meaningful
- Opt-in design may result in smaller leaderboard participation

### Mitigation Strategies
- Clearly communicate opt-in options
- Provide personal progress metrics regardless of leaderboard participation
- Regular feedback collection on gamification effectiveness
- A/B test different reward structures

## Related Decisions
- ADR-001: Modular Monolith architecture
- System 6: Gamification Engine

## Open Questions
- What XP values are appropriate for different achievement types?
- How to visualize progress for users not participating in leaderboards?
- Whether to introduce team-based gamification later

---

*Documented: 2026-12-22*