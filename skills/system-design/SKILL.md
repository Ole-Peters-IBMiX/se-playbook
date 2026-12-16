---
name: system-design
description: "Conceive the simplest possible data model, state machine, module boundaries, and trust boundaries BEFORE writing plans or code. Use for any new feature, non-trivial change, schema/API evolution, or architecture decision so complexity never gets built in the first place."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "design"
  tier: "reasoning"
  triggers: "design feature, architecture, data model, new module, boundary design, keep it simple"
---

# System Design (Simplicity by Construction)

Preventing accidental complexity before code exists is ten times cheaper than
refactoring it later. This stage sits between `git-branching` (or
`ticket-definition`) and `writing-plans`. Its job: find the **simplest design
that satisfies every positive and negative requirement**.

> **The Golden Metric:** Good design minimises how many facts, states, and
> files a reader must hold in their head at once to make a safe change.

## Entry Gate (do not start without these)
- [ ] Completed ticket contract (`skills/ticket-definition`) with explicit
      positive ACs, negative/abuse ACs, and out-of-scope list.
- [ ] Existing code paths read (grep/inspect real files; never design against
      remembered architecture).

Trivial single-function bugfixes with zero boundary, state, or schema changes
may record `N/A — single-function fix, no new state/boundary` and proceed to
`test-driven-development`. Everything else runs this checklist in order.

## Ordered Checklist

1. **Data & State First (make illegal states unrepresentable).**
   - List the exact domain records and state transitions.
   - Replace boolean flag combinations (`is_active && !is_archived && is_paid`)
     with one explicit lifecycle state enum/union (`draft | active | archived`).
   - Separate **stored truth** from **derived values**: never persist a field
     that can be computed cheaply from existing truth. If caching is proven
     necessary, name its exact invalidation trigger.
2. **Draw the One-Line Flow (Pure Core, Imperative Shell).**
   - Every operation follows one straight pipeline:
     `Input -> Boundary Limit & Parse -> AuthN/Object-AuthZ/State Check -> Pure Calculation (data in, data out, no I/O) -> Policy Decision (at handler edge) -> Atomic Persist/Emit -> Projected Response`.
   - Calculation functions return values/findings; they never throw HTTP
     statuses, mutate globals, or write to storage.
3. **Design It Twice (Simplicity Tournament).**
   - Sketch **Option A** (the most direct, brute-force, data-driven solution
     reusing existing primitives) and **Option B** (an alternative boundary or
     data layout).
   - Compare them on four counts: **(a)** concepts introduced, **(b)** mutable
     state locations, **(c)** indirection layers, **(d)** failure modes.
   - Pick the option with lower counts unless a hard requirement forces the
     other. Read [references/simplicity-first-principles.md](references/simplicity-first-principles.md)
     when weighing trade-offs.
4. **Map Trust Boundaries & Blast Radius.**
   - Name every untrusted input source (HTTP, file, queue, webhook, DB blob,
     LLM output, MCP/tool metadata) and its single boundary parser.
   - Name every shared schema/format touched and list **every producer and
     consumer** (`file:line`) in the repository.
   - Name every external call, lock, queue, or timer and its timeout/release
     owner.
5. **Define Errors Out of Existence.**
   - Prefer total functions, idempotent operations, and bounded defaults over
     sprawling exception trees, while failing closed on security, auth, and
     corrupted invariants.

## Do's & Don'ts

- **DO** reuse standard library types, existing repo patterns, and plain data
  tables before inventing classes, registries, or frameworks.
- **DO** design deep modules: narrow public signature, rich internal work,
  private helpers next to their single caller.
- **DON'T** introduce an interface, base class, plugin hook, wrapper, or
  config knob for a single caller ("just in case we need another later").
- **DON'T** pass raw unparsed dicts/JSON/strings across module boundaries.
- **DON'T** split one cohesive transaction across microservices, background
  queues, or event buses unless hard latency/decoupling requirements demand it.
- **DON'T** write production code during this stage.

## Circuit Breaker (Anti-Spin Rule)
If Option A and Option B both require >3 new abstractions or unclear
cross-system coupling, **STOP**: either a hidden requirement is unresolved
(return to `requirements-engineering`) or feasibility is unknown (run a
time-boxed `spike`). Do not invent speculative architecture.

## Exit Gate
Fill out [assets/design-record.template.md](assets/design-record.template.md)
in the ticket/plan artifact. Every slot must contain concrete types,
`file:line` references, or `N/A — <reason>` before loading `writing-plans`.
