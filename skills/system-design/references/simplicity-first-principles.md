# Simplicity First Principles (Creation-Time Reference)

Load this reference when designing a new module, refactoring a tangled design
at the drawing board, or arbitrating between two design candidates.

## 1. Data Dominates Control Flow
Complex control flow (`if/else` ladders, nested flags, scattered callbacks)
is almost always a symptom of a weak data model.
- Model rules, permissions, and state transitions as **declarative tables or
  typed state maps** that a 15-line interpreter evaluates and a unit test
  inspects directly.
- Encode invariants in types at the boundary (`NonEmptyList`, `BoundedInt`,
  `VerifiedTenantId`, `ActiveOrder`) so downstream code never re-checks them.

## 2. Untangle the Four Things People Conflate
Rich systems rot when they braid distinct concerns together:
- **Value vs. State:** Keep domain logic as pure functions over immutable
  values; isolate mutation to a thin transaction shell at the edge.
- **What vs. How (Policy vs. Mechanism):** Separate business rules (who is
  eligible, which findings block) from transport/storage mechanics (HTTP, SQL,
  queues).
- **Order vs. Concurrency:** Default to sequential, synchronous execution
  inside a single transaction. Add async queues, locks, or caches **only**
  with measured throughput/latency need and an explicit idempotency key.
- **Identity vs. Representation:** Internal storage layout is never the
  external API response; project explicit DTOs out and allowlist explicit
  fields in.

## 3. Deep Modules Over Shallow Layer Cake
- **Shallow module (smell):** `Controller -> ServiceInterface -> ServiceImpl
  -> Manager -> RepositoryInterface -> RepositoryImpl` where four layers just
  forward arguments unchanged. Every change touches six files and adds zero
  safety.
- **Deep module (goal):** One small, obvious entry function/interface whose
  signature states exact inputs, outputs, and failure modes, hiding all
  internal steps behind module privacy.
- **Rule of Three for Abstractions:** Duplicate 5 lines twice before
  extracting a shared abstraction. Wrong unification is far costlier than
  small local duplication (see `skills/complexity-reduction`).

## 4. Designing AI & Agent-Harness Components
When the software itself orchestrates LLMs, tools, prompts, or plugins:
- **Treat the LLM as an untrusted text generator, never a security principal.**
  Permissions belong to the authenticated human/service session, intersected
  with a hard deterministic policy layer outside the model.
- **Separate Data Plane from Control Plane:** Untrusted external text (files,
  tickets, web pages, tool results) must never dynamically enable tools,
  alter system policies, or construct shell/SQL/URL strings without strict
  allowlist validation.
- **Bound Every Loop:** Every agent turn, tool retry, subagent fan-out, and
  context buffer requires a hard numeric cap (`max_steps`, `max_bytes`,
  `total_deadline_ms`) enforced in host code.
