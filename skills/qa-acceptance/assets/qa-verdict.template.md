# QA Acceptance Verdict — <Ticket ID>

- **Declared environment & what is real vs. faked:** `<e.g. staging-eu | local (mock IdP, single proc)>`
- **Tester & human approver of record:** `<names or explicit pending approval>`

## Per-Criterion Verdict Table (Positive & Abuse Paths)
| AC / Guard Case | Environment @ Artifact ID / SHA | Method & Expected Outcome | Verdict | Observation / Evidence or Blocker |
|---|---|---|---|---|
| AC-1 (Happy path) | `<target @ artifact>` | `<method and expected result>` | `<PASS, FAIL, or NOT-RUN>` | `<observed result and evidence, or blocker and next action>` |
| AC-2 (Unauthorized / wrong object) | `<target @ artifact>` | `<method and expected denial>` | `<PASS, FAIL, or NOT-RUN>` | `<observed result and evidence, or blocker and next action>` |
| AC-3 (State / limit / concurrency) | `<target @ artifact>` | `<method and expected result>` | `<PASS, FAIL, or NOT-RUN>` | `<observed result and evidence, or blocker and next action>` |
| Smoke regression set | `<target @ artifact>` | `<method and baseline>` | `<PASS, FAIL, or NOT-RUN>` | `<observed result and evidence, or blocker and next action>` |

## Remaining Checks / Owner Waivers
- `<None, or criterion + target + next action; include owner, approval reference, and scope for any waiver>`

Keep every actual verdict above unchanged. Record the separate QA gate and any
approval reference in the stage tracker and MR.
