---
name: ticket-definition
description: "Author or validate an unambiguous work contract (ticket) with DoR, DoD, scope envelope, invariant/security clauses, deliverables, and >=3 testable positive and negative acceptance criteria before work starts."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "ticket"
  tier: "reasoning"
  triggers: "create ticket, write work contract, start work item, check DoR, refine ticket"
---

# Ticket Definition (The Work Contract)

For humans and AI agents alike, **the ticket is a binding work contract**.
Implementation (`lean` or `full` track) may never start on a half-defined
ticket; incomplete tickets return to `skills/requirements-engineering`.

Pick the matching template so smaller execution models have zero room for
guesswork (also ready to copy directly into `.github/ISSUE_TEMPLATE/`):
- **Universal contract:** [assets/ticket-contract.template.md](assets/ticket-contract.template.md)
- **Lean 1-page contract (Requirements + Design + Ticket):** [assets/lean-contract.template.md](assets/lean-contract.template.md)
- **Feature issue:** [assets/feature.issue-template.md](assets/feature.issue-template.md)
- **Bug issue:** [assets/bug.issue-template.md](assets/bug.issue-template.md)
- **Task / Decision issue:** [assets/task-decision.issue-template.md](assets/task-decision.issue-template.md)
- **Epic issue:** [assets/epic.issue-template.md](assets/epic.issue-template.md)

## Ordered Checklist

1. **Classify & Prioritize.**
   - **Type** (pick one): `epic` | `feature` | `bug` | `task` | `decision`.
   - **Priority**: `P0` release-blocker | `P1` next milestone | `P2` backlog |
     `P3` someday.
   - **Criticality label**: tag `critical` upfront if touching auth/permissions,
     data integrity, money, compliance/audit, public API contracts, or
     infrastructure/migrations (triggers mandatory second review).
2. **Define the Scope Envelope.**
   - List **in-scope deliverables** as verifiable artifacts (endpoint, migration,
     UI state, test, doc) — never adjectives.
   - List **allowed area/paths** and explicit **out-of-scope exclusions** so
     agents do not perform drive-by edits.
3. **Write Explicit Invariant & Security Clauses.**
   - Who is allowed, who is denied (role + object/tenant ownership), which
     entity states are legal/forbidden, max input/rate bounds, and concurrency
     expectations (including whether in-memory guards hold across instances).
4. **Write >=3 Testable Acceptance Criteria (>=2 for small tasks).**
   - Every AC must be observable against the **running system**, not the diff.
   - Include both **Happy-Path ACs** and **Negative/Abuse ACs** (unauthorized
     actor, forbidden entity state, over-limit/malformed input, duplicate
     concurrent call).
5. **For Bug Tickets Specifically.**
   - Exact deterministic reproduction commands, plain-language **Expected vs.
     Actual** (understandable to outsiders), forensic **Evidence** (`file:line`,
     logs), and an **empty Root Cause slot** filled only after
     `systematic-debugging` (symptom patches are rejected).
6. **Check Language & State Machine.**
   - Tickets, labels, branches, commits, MRs, code, tests: **English** (local
     language only in explicitly marked management blocks).
   - Follow strict lifecycle: `draft -> ready (DoR met) -> in progress (branch cut) -> review (MR open) -> done (DoD re-verified ON MERGED COMMIT)`.

## Do's & Don'ts
- **DO** turn unresolved architectural or policy questions into a `decision`
  ticket whose outcome is written back as a permanent artifact.
- **DON'T** mark a ticket `done` when a branch is pushed — only after post-merge
  verification passes. Regressions reopen to `in progress`.
- **DON'T** mix behavior changes and broad refactors into one contract.

## Exit Gate
All DoR checkboxes in [assets/ticket-contract.template.md](assets/ticket-contract.template.md)
are checked with zero `TBD` placeholders before `git-branching` starts.
