---
name: Feature
about: A bounded, testable feature slice with codebase evidence, invariants, DoR/DoD, and >=3 acceptance criteria
title: "[FEAT] "
labels: ["type/feature"]
---
<!-- SE Cycle: requirements -> ticket -> branch -> design -> plan -> TDD (+ secure-coding) -> review -> QA -> merge -->
Priority: `<P0 | P1 | P2 | P3>` · Criticality: `<standard | critical>` · Track: `<lean | full>` · Epic: `<#id or none>` · External ref: `<id or none>` · Branch: `feat/<slug>`

> **Stakeholder Summary (optional, 1 non-technical sentence, local language allowed):** `<what changes for users or business outcomes>`

## 1. Context & Problem Statement
`<Why this is needed and what operational problem it solves — separate from any proposed UI widget>`

## 2. Codebase Reality Check (Verified, Never Guessed)
- **Existing paths inspected (`file:line`):** `<routes, models, permissions, tests>`
- **Shared-format / downstream consumers:** `<every reader/writer path or N/A — isolated surface>`

## 3. Scope Envelope
- **Deliverables (concrete artifacts):**
  - `<endpoint / UI view / schema migration / test / doc>`
- **Allowed touch paths:** `<exact directories or files>`
- **Out of scope (do NOT build or refactor):** `<explicit exclusions>`

## 4. Invariants, Permissions & Bounds
- **Allowed actors & tenant/object ownership:** `<who may read/write which records>`
- **Forbidden actors & entity states:** `<e.g. non-owners -> 403/404; archived/locked states -> 409>`
- **Input / size / rate / timeout bounds:** `<max payload bytes, item limits, external call timeout>`
- **Concurrency & idempotency:** `<duplicate submit / parallel edit behavior across replicas>`

## 5. Acceptance Criteria (>=3, Observable on Running System)
1. **Happy path:** Given `<precondition>`, when `<action>`, then `<observable result>`.
2. **Auth / cross-object guard:** Given `<unauthenticated or other-tenant actor>`, when `<action>`, then `<401/403/404 before side effects>`.
3. **State / bound / concurrency abuse guard:** Given `<forbidden entity state, over-limit payload, or duplicate concurrent call>`, when `<action>`, then `<deterministic rejection or idempotent outcome>`.

## 6. Dependencies
Blocked by: `<#ticket or none>` | Parallel-safe with: `<#ticket or none>`

## 7. Definition of Ready (DoR) & Definition of Done (DoD)
### DoR (all checked BEFORE cutting branch)
- [ ] Spec / codebase reality verified (`file:line`)
- [ ] Blockers & forking questions resolved
- [ ] Scope envelope, invariants & `>=3` ACs complete

### DoD (all checked ON MERGED COMMIT before closing)
- [ ] Failing tests (happy + abuse guards) committed before production code (`<red_sha>`)
- [ ] Full test suite, type-check & linter green (`<exact commands>`)
- [ ] Preventive security self-check completed (`skills/secure-coding`)
- [ ] Independent review passed (`+ adversarial-review / 2nd review` if `critical` or boundary-touching)
- [ ] Docs updated & ACs re-verified after merge
