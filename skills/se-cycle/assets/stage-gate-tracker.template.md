# SE Cycle Stage-Gate Tracker — <Ticket ID / Task>

Update sequentially. Do not advance a stage while the current gate lacks
verifiable evidence.

- [ ] **1. Requirements (`requirements-engineering`):** Spec artifact: `<path/link>` | Implicit matrix checked: `<yes>`
- [ ] **2. Ticket (`ticket-definition`):** Ticket ref: `<id>` | Positive + negative ACs count: `<N>`
- [ ] **3. Branch (`git-branching`):** Branch: `<type/slug>` | Base target: `<branch@sha>` | Owner git identity verified: `<name <email>>`
- [ ] **4. Design (`system-design`):** Design record: `<path/link or N/A — trivial single-function fix>`
- [ ] **5. Plan (`writing-plans`):** Plan location: `<path/link or N/A — single-commit task>`
- [ ] **6. Implement (`test-driven-development` + `secure-coding`):** Red-test SHA: `<sha>` | Green suite cmd + exit: `<cmd -> 0>` | Security self-check: `<done/N/A>`
- [ ] **7. Review (`code-review` + `adversarial-review`):** Reviewer(s): `<identity>` | Head SHA: `<sha>` | Adversarial pass: `<done/N/A — reason>` | Class sweep: `<done>`
- [ ] **8. QA (`qa-acceptance`):** Environment + artifact ID: `<env@id>` | All ACs PASS: `<yes>`
- [ ] **9. Merge & Verify (`mr-delivery` + `ci-gates`):** MR ref: `<id>` | Merge SHA: `<sha>` | Post-merge suite green: `<cmd -> 0>`
- [ ] **10. Deploy & Operate (`deployment` + `incident-response`):** Rollback target: `<id>` | Monitoring/alert check: `<evidence or N/A — non-deployed>`
