# MR Description & Converged Review Ledger Template

## Part 1: MR Description Body
### Summary & Root Cause
`<1 paragraph: what was missing/wrong, root mechanism, what this branch changes>`
- **Ticket:** `<link/id>` | **Red-test commit SHA:** `<sha>` | **Agent disclosure:** `<human vs agent parts>`

### Commits
- `<sha> — <one-line summary>`

### Controls, Security Posture & Shared-Format Consumers
- **Enforced controls (`claim -> file:line`):** `<e.g. Tenant ownership + active-state guard -> src/handler.py:48>`
- **Shared format/schema consumers:** `<consumer path -> updated | pinned unchanged by test_name | N/A>`

### Verification Output (Verbatim, Zero Hedged Claims)
- **Suite vs. baseline `<base_sha>`:** `<command -> X passed, 0 new failures>`
- **Lint & type-check:** `<command -> exit 0>`
- **QA gate:** `<PASS, BLOCKED with next action, or WAIVER ACCEPTED>` — `<QA receipt and project approval reference if waived>`

### Not in This MR (Deliberate Exclusions)
- `<item + reason / follow-up ticket>`

---

## Part 2: Converged Agent Review Ledger (Single MR Comment)
1. **Scope & Head:** Reviewed `<head_sha>` against `<base_branch@sha>`.
2. **Test & Guard-Removal Proof:** `<per AC result + mutations seen RED>`.
3. **Review Rounds:** `<Round N @ sha — model/owner — adversarial checks run vs NOT-RUN>`.
4. **Findings Ledger:** `<finding -> severity -> confirmed/rejected -> fixing commit SHA or ticket>`.
5. **Remaining Nits:** `<item -> left on purpose because ...>`.
6. **Not Verified & Limits:** `<environment-only items; human reviewer of record decides>`.
