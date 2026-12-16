# Lean Work & Design Contract — <Title>

Use this single compact artifact for **`lean` track** work (`skills/se-cycle`):
bounded features, standalone tools, or focused fixes that need full TDD and
security discipline without multi-document enterprise ceremony.

- **Track:** `lean` · **Type:** `<feature | bug | task>` · **Priority:** `<P0..P3>` · **Branch:** `<feat|fix|chore>/<slug>`
- **Assumed reversible defaults:** `<autonomous layout/library/UI defaults the owner may override>`

## 1. Outcome & Scope Envelope
- **Problem & desired outcome:** `<1–3 sentences>`
- **In-scope deliverables & allowed paths:** `<concrete files/endpoints/views>`
- **Explicitly out of scope:** `<what will NOT be built>`

## 2. Minimal Data, State & Boundary Design (`system-design`)
- **Core records & explicit state enum:** `<types/states; illegal states prevented how>`
- **One-line flow:** `<Input -> Limit/Parse -> Auth/State Check -> Pure Core -> Persist/Respond>`
- **Trust boundaries, bounds & sinks:** `<max input size, auth/ownership rule, timeouts, safe sinks or N/A — pure local logic>`
- **Affected consumers (`file:line`):** `<paths or N/A — standalone/isolated>`

## 3. Acceptance Criteria (>=3, Positive + Negative)
- **AC-1 (Happy path):** Given `<context>`, when `<action>`, then `<observable result>`.
- **AC-2 (Auth / state / input rejection):** Given `<unauthorized actor, forbidden state, or invalid/oversized input>`, when `<action>`, then `<safe rejection before side effects>`.
- **AC-3 (Edge / idempotency / empty-or-max case):** Given `<0 items, duplicate action, or failure>`, when `<action>`, then `<deterministic outcome>`.

## 4. Verification Receipt (Complete Before Delivery)
- [ ] **Red-first test SHA:** `<sha>` | **Green suite + lint + types:** `<exact command -> exit 0>`
- [ ] **Security floor verified (`secure-coding` + `secrets-handling`):** `<enforcing file:line or N/A — reason>`
- [ ] **Independent review & defect class sweep:** `<reviewer + sweep result>`
- [ ] **Live runtime QA (`qa-acceptance`):** `<exact command/URL exercised -> all ACs PASS>`
