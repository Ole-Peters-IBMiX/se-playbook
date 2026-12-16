---
name: se-cycle
description: "Master software-engineering pipeline for any code or system change — enforces stage order, implicit feature completeness, model-tier routing, anti-spin circuit breakers, and hard evidence gates. Load this first for every engineering task."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "master"
  tier: "any"
  triggers: "any code change, feature, bugfix, refactor, engineering task"
---

# SE Cycle (Master Pipeline)

Follow this stage sequence in exact order — never reorder, never skip a gate.
Track progress using [assets/stage-gate-tracker.template.md](assets/stage-gate-tracker.template.md).
For delegation, review independence, and prompt-injection rules, read
[references/agent-collaboration.md](references/agent-collaboration.md).

## Ordered Stage Checklist

1. **Requirements (`skills/requirements-engineering`)** — Elicit unstated
   constraints, check codebase reality, expand the 10 implicit completeness
   dimensions, and name abuse cases. *Gate:* verified spec, zero silent
   assumptions.
2. **Ticket (`skills/ticket-definition` / `skills/issue-triage`)** — Author
   or verify the work contract. *Gate:* Type, Priority, DoR, DoD, allowed
   scope, deliverables, and >=3 testable ACs (including negative/abuse cases).
3. **Branch (`skills/git-branching`)** — Cut `<type>/<slug>` from the live
   integration target; configure human owner git identity. *Gate:* never
   commit on a shared branch.
4. **Design (`skills/system-design`)** — Model data/states first, run the
   Design-It-Twice simplicity check, map trust boundaries and shared-format
   consumers. *Gate:* filled design record (or explicit `N/A` for a trivial
   single-function fix).
5. **Plan (`skills/writing-plans`)** — Break non-trivial work into mechanical,
   single-commit tasks with exact paths and test commands. *Gate:* zero
   guesswork; write no production code while planning.
6. **Implement (`skills/test-driven-development` + `skills/secure-coding`)**
   — Failing test committed first (positive + guard/abuse probes), minimal
   code to green, preventive security self-check, refactor while green
   (`skills/refactoring` / `skills/complexity-reduction`).
7. **Debug (`skills/systematic-debugging`)** — Enter immediately whenever a
   test, build, or runtime check fails unexpectedly. Reproduce -> isolate ->
   explain in one sentence -> root fix -> sweep defect class.
8. **Review (`skills/code-review` + `skills/adversarial-review`)** — Fresh
   reviewer context (`reviewer != author`). Run `adversarial-review` as its
   own pass whenever the diff touches input, shared state, locks/queues,
   outbound calls, or structured text parsing; converge agent pre-rounds
   before human sign-off.
9. **QA (`skills/qa-acceptance`)** — Verify every positive and negative AC
   against a real running environment with surface-matching evidence.
10. **Merge & Verify (`skills/mr-delivery` + `skills/ci-gates` + `skills/release-flow`)**
    — Verify diff purity, review ledger, merge-result CI, security/secrets
    gates (`skills/security-hardening`, `skills/secrets-handling`), squash
    merge, and re-verify DoD on the merged commit.
11. **Deploy & Operate (`skills/db-migration` + `skills/deployment` + `skills/incident-response`)**
    — Backward-compatible migrations first, pinned artifact promotion,
    post-deploy verification, monitoring/alerting baseline, rollback ready.

## Implicit Completeness Rule ("What Humans Leave Unsaid")
When a human says *"build X"* or *"refine Y"*, the request implies more than
the happy path. Before implementation is done, ensure permissions/ownership,
forbidden lifecycle states, input/size limits, empty/error/loading states,
concurrency/idempotency, downstream consumers, tests, and observability are
explicitly handled or marked `Out of Scope` in the ticket.

## Ops Tiering (Never Blanket-Exempt)
- **Read-only ops** (health check, log inspection, status query): evidence-only
  — written result with verbatim command output.
- **State-changing production ops** (restart, manual job): runbook + second
  approver named before execution + audit-log entry.
- **Behavior-changing toggles** (feature flags, permissions, routing): full
  mini-cycle (ticket + review + verification). *"It's just a toggle"* is the
  classic bypass.

## Hard Gates & Anti-Spin Circuit Breaker
- **Red-before-green:** No behavior change ships without a test seen failing
  first; behavior-preserving work proves green-before and green-after on the
  same suite.
- **Defect class sweep:** Every pattern finding is grepped across the codebase
  and fixed or ticketed before close. One route fixed is not the class fixed.
- **Trust but verify:** Every reported count, path, or pass claim is
  re-verified from source. Narration is never evidence.
- **Anti-spin circuit breaker:** Never repeat a failed fix, build, or review
  cycle more than **2 times** using the same approach. On failure #2, stop
  editing, enter `systematic-debugging` (or escalate to the human owner with
  exact reproduction output and open hypotheses).
