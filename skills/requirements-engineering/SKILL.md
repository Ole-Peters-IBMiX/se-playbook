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

1. **Separate Problem from Proposed Solution (Anti-XY Check).**
   - Quote the exact user/epic source (never paraphrase from memory).
   - State the underlying operational problem and desired outcome *separately*
     from any UI widget or technical mechanism the requester suggested.
2. **Establish a Ubiquitous Glossary.**
   - List every domain noun and status word in the request (`event`, `active`,
     `archived`, `classic`, `owner`, `recipient`). Give each **one exact
     definition** mapped to code/schema terms; eliminate synonyms and overloaded
     words.
3. **Check Codebase Reality First.**
   - Inspect existing routes, models, configs, permissions, flags, and tests
     (`file:line`). Classify every part as: *missing*, *partial*, *wired
     differently than assumed*, or *already working but undocumented*.
4. **Elicit Tacit Knowledge (The 5 Shadow Questions).**
   Humans describe happy paths and omit "obvious" domain taboos. Explicitly
   resolve (from docs/code or by asking the stakeholder):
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
5. **Expand the 10 Implicit Completeness Dimensions.**
   Walk the matrix in [references/elicitation-and-implicit-scope.md](references/elicitation-and-implicit-scope.md)
   so unstated necessities (empty/loading/error UI states, pagination/limits,
   idempotency, audit/monitoring, migration/rollout) become explicit deliverables
   or explicit `Out of Scope` lines.
6. **Specify Abuse Cases Alongside Happy Paths.**
   For every input or shared-state requirement, state observable behavior for:
   unauthorized caller, cross-tenant/object ID, forbidden entity state,
   oversized payload, concurrent duplicate request, and dependency timeout.
7. **Anchor Rules as Machine-Checkable Artifacts.**
   State machines, permission matrices, schemas, and thresholds must target
   declarative code/config tables tested in CI — prose explains *why*, tables
   define *what*.

## Do's & Don'ts

- **DO** stop and ask sharp, bounded multiple-choice questions when business
  rules conflict or tacit exclusions are unclear.
- **DO** record every stakeholder answer as a permanent repo/ticket artifact
  (decisions in chat alone do not exist).
- **DON'T** silently invent business policy, role rules, or retention limits
  to "be helpful".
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
