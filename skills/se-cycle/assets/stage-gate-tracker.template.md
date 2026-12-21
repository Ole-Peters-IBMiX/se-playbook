# SE Cycle Stage-Gate Tracker — <Ticket ID / Task>

Update sequentially for the calibrated track (`prototype` | `lean` | `full`).
Do not advance a stage while the current gate lacks verifiable evidence. Mark
track-skipped stages explicitly as `N/A — <track and reason>`. Leave the QA
box unchecked while its gate is `BLOCKED`.

- [ ] **0. Calibration & Handshake (`se-cycle`):** Track: `<prototype | lean | full>` | Sync Point 1 aligned: `<yes>` | Assumed defaults & non-goals: `<path or inline>`
- [ ] **1. Requirements (`requirements-engineering`):** Spec artifact: `<path/link>` | Implicit scope calibrated to track: `<yes>`
- [ ] **2. Ticket (`ticket-definition`):** Ticket/contract ref: `<id or combined lean spec>` | Positive + negative ACs count: `<N or N/A — prototype track>`
- [ ] **3. Branch (`git-branching`):** Branch: `<type/slug>` | Base target: `<branch@sha>` | Owner git identity verified: `<name <email>>`
- [ ] **4. Design (`system-design`):** Design record: `<path/link or N/A — trivial single-function fix / prototype track>`
- [ ] **5. Plan (`writing-plans`):** Plan location: `<path/link or N/A — single-commit or lean bounded task>`
- [ ] **6. Implement (`test-driven-development` + `secure-coding`):** Red-test SHA: `<sha or N/A — prototype track>` | Green suite cmd + exit: `<cmd -> 0>` | Security floor & self-check: `<done>`
- [ ] **7. Review (`code-review` + `adversarial-review`):** Reviewer(s): `<identity or N/A — prototype track>` | Head SHA: `<sha>` | Adversarial pass: `<done or N/A — reason>` | Class sweep: `<done or N/A — reason>`
- [ ] **8. QA (`qa-acceptance`):** Environment + artifact ID: `<env@id>` | Gate: `<PASS, BLOCKED with next action, or WAIVER ACCEPTED>` | Evidence: `<QA receipt or prototype smoke output; approval reference if waived>`
- [ ] **9. Merge & Verify (`mr-delivery` + `ci-gates`):** MR ref: `<id or N/A — unmerged prototype>` | Merge SHA: `<sha or N/A — reason>` | Post-merge suite green: `<cmd -> 0 or N/A — reason>`
- [ ] **10. Deploy & Operate (`deployment` + `incident-response`):** Rollback target: `<id or N/A — non-deployed>` | Monitoring/alert check: `<evidence or N/A — non-deployed>`

## Upstream Backport Log (record any Stage X -> Stage Y re-entry)
- **Backports triggered:** `<none — linear run | Level 2 (Stage X -> Design): <reason> | Level 3 (Stage X -> Requirements): <reason & owner decision>>`

