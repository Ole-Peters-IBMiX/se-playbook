# System Design Record — <Ticket ID>: <Title>

## 1. Problem & Invariants (1–3 sentences)
- **Goal:** <what must become true>
- **Hard invariants (must never hold false):** <e.g. archived items never accept mutations; tenant A never sees tenant B rows>
- **Explicit non-goals:** <what we refuse to build here>

## 2. Data & State Model
- **Source-of-truth entities/tables:** <exact files/tables + new/changed fields>
- **Lifecycle states & legal transitions:** `<state_a> -> <state_b> when <condition>` (or `N/A — stateless`)
- **Derived (non-stored) values:** <what is computed on read rather than duplicated>

## 3. Design-It-Twice Comparison
| Criterion | Option A (Simplest / Direct) | Option B (Alternative) |
|---|---|---|
| Summary | <1–2 lines> | <1–2 lines> |
| New concepts / abstractions | <count + names> | <count + names> |
| Mutable state / cache locations | <count + where> | <count + where> |
| Failure & race modes | <list> | <list> |

- **Chosen option & why:** <Option X — concrete reason>

## 4. One-Line Pipeline & Module Boundaries
- **Pipeline:** `<Entrypoint> -> <Auth/Object/State Guard> -> <Bound/Parse> -> <Pure Domain Calc> -> <Handler Decision> -> <Atomic Write/Outbox> -> <Response DTO>`
- **Public surface added/changed:** <exact function/endpoint signatures>
- **Kept private:** <internal helpers not exported>

## 5. Trust Boundaries, Consumers & Resource Limits
- **Untrusted inputs & bounds:** <source -> max size/count -> parser location>
- **Shared format/schema consumers checked:** <each reader/writer `file:line`, or `N/A — internal only`>
- **External calls, locks, queues & timeouts:** <resource -> timeout/cap -> cleanup `finally` owner>
- **Rollback & compatibility:** <how old readers/code coexist or roll back cleanly>
