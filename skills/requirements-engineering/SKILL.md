---
name: requirements-engineering
description: "Turn vague human ideas or stakeholder requests into complete, conflict-free, codebase-grounded requirements — eliciting tacit domain rules, resolving stakeholder cognitive biases, expanding unstated engineering scope, and specifying abuse cases before ticketing."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "requirements"
  tier: "reasoning"
  triggers: "new feature idea, vague request, we should build X, stakeholder workshop, gap analysis, refine concept"
---

# Requirements Engineering (Elicitation, Reality & Implicit Scope)

Input = a human goal, complaint, or feature request. Output = a complete,
unambiguous specification grounded in actual codebase evidence and confirmed
domain rules. **Ambiguity left here becomes cleanly verified nonsense later.**

Read [references/elicitation-and-implicit-scope.md](references/elicitation-and-implicit-scope.md)
whenever eliciting from stakeholders or expanding an underspecified feature.

## Ordered Checklist

1. **Calibrate Horizon & Separate Problem from Solution (Anti-XY + Right-Sizing).**
   - Quote the exact user/epic source (never paraphrase from memory).
   - State the underlying operational problem and desired outcome *separately*
     from any UI widget or technical mechanism the requester suggested.
   - Determine the intended **Rigour Track** (`prototype` clickdummy/PoC vs.
     `lean` bounded tool/feature vs. `full` shared-state production system —
     see `skills/se-cycle`) so a request for a quick calculator never triggers
     spaceship infrastructure.
2. **Establish a Ubiquitous Glossary.**
   - List every domain noun and status word in the request (`event`, `active`,
     `archived`, `classic`, `owner`, `recipient`). Give each **one exact
     definition** mapped to code/schema terms; eliminate synonyms and overloaded
     words.
3. **Check Codebase Reality First.**
   - Inspect existing routes, models, configs, permissions, flags, and tests
     (`file:line`). Classify every part as: *missing*, *partial*, *wired
     differently than assumed*, or *already working but undocumented*.
4. **Elicit Tacit Knowledge (The 5 Shadow Questions — High-Signal Only).**
   Humans describe happy paths and omit "obvious" domain taboos. Resolve from
   code/docs first; ask the human **only** where answers fork scope, security,
   or architecture:
   1. **Exclusion & State Matrix:** *Which roles/tenants must NOT see, receive,
      or trigger this — and in which entity states (e.g. archived/classic/locked)
      is the action forbidden even for authorized users?*
   2. **Reversal & Failure:** *What happens on undo, cancellation, timeout,
      duplicate submission, or partial downstream failure?*
   3. **Data Reality & Scale:** *Where does input originate, how malformed or
      delayed can it be, and what are the zero-item and max-volume cases?*
   4. **Signal Hygiene:** *If notifications/emails/events are emitted, who
      truly requires action vs. gets spammed, and how is deduplication handled?*
   5. **Consumer Blast Radius:** *Which existing screens, APIs, jobs, or
      reports read or write the same entities?*
5. **Expand the 10 Implicit Completeness Dimensions (Proportional to Track).**
   For `lean` and `full` work, walk the matrix in
   [references/elicitation-and-implicit-scope.md](references/elicitation-and-implicit-scope.md)
   so unstated necessities (empty/loading/error UI states, pagination/limits,
   idempotency, audit/monitoring, migration/rollout) become explicit deliverables
   or explicit `Out of Scope` lines. For `prototype`, record everything beyond
   the core demo loop under `Out of Scope (prototype)`.
6. **Specify Abuse Cases Alongside Happy Paths.**
   For every input or shared-state requirement, state observable behavior for:
   unauthorized caller, cross-tenant/object ID, forbidden entity state,
   oversized payload, concurrent duplicate request, and dependency timeout.
7. **Anchor Rules as Machine-Checkable Artifacts.**
   State machines, permission matrices, schemas, and thresholds must target
   declarative code/config tables tested in CI — prose explains *why*, tables
   define *what*.

## Do's & Don'ts

- **DO** decide reversible implementation details (folder layout, UI polish,
  local library idioms) autonomously and list them briefly as *Assumed Defaults*.
- **DO** batch at most 3–4 sharp, architecture- or scope-forking questions at
  once, pairing every question with a recommended default.
- **DO** handle **Level-3 Upstream Backports** cleanly: if later design, TDD,
  or QA proves a requirement contradictory or `>=2x` costlier than expected,
  update this spec with concrete Option A (lean) vs. Option B (full) trade-offs
  for owner sign-off before coding resumes.
- **DON'T** ask trivial, rubber-duck, or performative questions just to look
  thorough or make the user micromanage obvious engineering defaults.
- **DON'T** silently invent business policy, role exclusions, or retention
  limits to "be helpful".
- **DON'T** write adjectives (*"fast", "intuitive", "secure", "robust"*) as
  requirements — convert every adjective into a measurable threshold or
  observable behavior.

## Circuit Breaker
If feasibility depends on an unknown external behavior or performance limit
that reading docs/code cannot settle, pause requirements and run `skills/spike`
with 2–5 falsifiable questions before finalizing the spec.

## Exit Gate
Complete [assets/requirements-spec.template.md](assets/requirements-spec.template.md)
and obtain **human owner sign-off** before creating implementation tickets via
`skills/ticket-definition`.
