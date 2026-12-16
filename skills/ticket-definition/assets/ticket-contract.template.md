# Work Contract (Ticket) — <Title>

- **Type:** `<feature | bug | task | decision | epic>`
- **Priority:** `<P0 | P1 | P2 | P3>`
- **Criticality:** `<standard | critical (auth/data/money/compliance/public-api/migration)>`

## 1. Context & Goal
`<Why this change exists and what problem it solves; for bugs: plain-language Expected vs Actual + exact repro steps + forensic file:line evidence>`

## 2. Scope Envelope
- **Deliverables (verifiable artifacts):**
  - `<e.g. POST /v1/items/<id>/reviews endpoint + integration tests>`
- **Allowed touch paths / modules:** `<exact directories or files>`
- **Out of scope (do NOT touch or build):** `<explicit exclusions>`

## 3. Invariants, Permissions & Bounds
- **Allowed actors & ownership rule:** `<who may act on which tenant/object>`
- **Forbidden actors & entity states:** `<e.g. non-owners -> 403/404; classic/archived items -> 409>`
- **Input / rate / resource bounds:** `<max bytes, count, timeout>`
- **Concurrency & multi-instance semantics:** `<idempotency / DB constraint / multi-replica note>`
- **Affected downstream consumers:** `<list readers/writers or N/A — reason>`

## 4. Acceptance Criteria (Observable on Running System)
- **AC-1 (Happy path):** Given `<context>`, when `<action>`, then `<observable result>`.
- **AC-2 (Unauthorized / cross-object guard):** Given `<other user/tenant or unauthenticated>`, when `<action>`, then `<401/403/404 before body/side-effect>`.
- **AC-3 (State / bound / concurrency abuse guard):** Given `<forbidden state, oversized input, or simultaneous duplicate>`, when `<action>`, then `<exact rejection/idempotent outcome>`.

## 5. Definition of Ready (DoR) & Definition of Done (DoD)
- **DoR:** [ ] Requirements/repro verified in code · [ ] Blockers resolved · [ ] Invariants & >=3 ACs complete
- **DoD:** [ ] Failing test committed before fix · [ ] Full baseline suite + lint + types green (`<exact commands>`) · [ ] Defect class swept across repo · [ ] Independent review (+ adversarial/2nd review if critical) passed · [ ] Verified on target/merged commit + monitoring ready
