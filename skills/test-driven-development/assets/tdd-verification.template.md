# TDD & Invariant Verification Receipt — <Ticket ID>

- **Failing-test commit SHA (red before fix):** `<sha>`
- **Implementation commit SHA (green):** `<sha>`
- **Key assumption falsification test:** `<assumption -> test_file::test_name>`

## Guard & Boundary Test Matrix
| Check | Positive Control Test | Negative / Abuse Probe Test | Guard Broken -> Seen Red? |
|---|---|---|---|
| Happy path / core symptom | `<test_name>` | `<test_name or N/A>` | `<yes — mutation described>` |
| Order of checks (Auth before read/limit) | `<test_name or N/A — no input route>` | `<unauth oversized -> 401/403 + <=K bytes read>` | `<yes / N/A>` |
| Object/Tenant & State guard (BOLA) | `<owner + valid state>` | `<other user/tenant + forbidden state>` | `<yes / N/A>` |
| Concurrency (simultaneous duplicate) | `<single call>` | `<parallel double call -> 1 effect>` | `<yes / N/A>` |
| Fail-closed on throw/timeout | `<normal check>` | `<stubbed throw -> deny>` | `<yes / N/A>` |

## Full Baseline Gate Evidence
- **Base commit SHA compared:** `<base_sha>`
- **Test command & verbatim summary:** `<cmd -> X passed, 0 new failures>`
- **Type-check & lint commands:** `<cmd -> exit 0>`
