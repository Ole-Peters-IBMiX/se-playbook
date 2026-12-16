# QA Acceptance Verdict — <Ticket ID>

- **Declared environment & what is real vs. faked:** `<e.g. staging-eu | local (mock IdP, single proc)>`
- **Deployed artifact / commit SHA verified:** `<artifact_id @ sha>`
- **Tester & human approver of record:** `<names>`

## Per-Criterion Verdict Table (Positive & Abuse Paths)
| AC / Guard Case | Expected Outcome | Observed Outcome | Verdict (`PASS`/`FAIL`) | Evidence (`cmd output` / `screenshot path`) |
|---|---|---|---|---|
| AC-1 (Happy path) | `<expected>` | `<observed>` | `<PASS/FAIL>` | `<evidence>` |
| AC-2 (Unauthorized / wrong object) | `<401/403/404>` | `<observed>` | `<PASS/FAIL>` | `<evidence>` |
| AC-3 (State / limit / concurrency) | `<expected>` | `<observed>` | `<PASS/FAIL>` | `<evidence>` |
| Smoke regression set | `<0 new failures>` | `<observed>` | `<PASS/FAIL>` | `<evidence>` |

## Remaining Environment-Only Checks / Waivers
- `<None, or explicit item awaiting staging + named owner>`
