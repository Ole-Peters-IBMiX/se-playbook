# Code Review Verdict — <MR / Ticket ID>

- **Reviewed at commit SHA:** `<exact_40_or_short_sha>`
- **Reviewer identity & role:** `<human name | model + owner (pre-round #N | 1st of 2 | sole)>`
- **Verdict:** `<APPROVE | MINOR nits | REQUEST CHANGES | REJECT>`

## 1. Comprehension Restatement (2–3 sentences)
`<What the diff actually changes and which ticket criteria it addresses>`

## 2. Static Scan, Baseline Gates & Guard-Break Evidence
- **Static hazard scan:** `<command/patterns checked -> clean or findings>`
- **Baseline gates run:** `<test/lint/typecheck commands + counts vs base SHA>`
- **Guard-break checks:** `<guard @ file:line removed -> test_name went RED -> restored clean>`
- **Adversarial review pass:** `<link/section ref or N/A — pure internal non-I/O change>`

## 3. Acceptance Criteria Verdict Table
| AC | Verdict (`PASS` / `FAIL`) | Reproducible Evidence (`cmd`, `file:line`, observed output) |
|---|---|---|
| AC-1 | `<PASS/FAIL>` | `<evidence>` |
| AC-2 | `<PASS/FAIL>` | `<evidence>` |
| AC-3 | `<PASS/FAIL>` | `<evidence>` |

## 4. Findings (`Blocker` / `Major` / `Nit`) & Sibling Class Sweep
- `<[Severity] file:line — scenario (input -> wrong output) — sibling grep result>` (or `None`)

## 5. Risk Callouts & Not Verified (Explicit List)
- **Could still break:** `<specific edge/scale/deployment risk>`
- **Not verified in this review:** `<named tools, browsers, DBs, or live integrations not run>`
