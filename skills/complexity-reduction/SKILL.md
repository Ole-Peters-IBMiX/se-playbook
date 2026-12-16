---
name: complexity-reduction
description: "Reduce cognitive load in an existing messy or unfamiliar codebase and harden 'works locally' code into safe, deployable, behavior-preserving structure. Router across smell review, structural refactor, and production hardening."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "refactor"
  tier: "reasoning"
  triggers: "cleanup beyond a finding list, nobody understands this module, messy repo, simplify existing code, make it deployable"
---

# Complexity Reduction (Existing Code Simplification Router)

Turn existing code that *"works but nobody understands"* into code a newcomer
can follow and deploy safely. *(To design new code simply from day one, load
`skills/system-design` before building.)*

Boundary with `skills/refactoring`: `refactoring` enforces *how to step
safely* (one move per commit, green before/after); this skill provides the
*architectural lens* for *what to simplify and why*.

## The One Metric
> Good code minimises how much you must hold in your head to make a change
> safely. Find the smallest self-contained truth and give it one home.

## Router — Load Only the Playbook Matching Current Step
| Current objective | Load on demand |
|---|---|
| Understand / review / rank smells (analysis only, zero edits) | [references/01-smell-review.md](references/01-smell-review.md) |
| Simplify / untangle an existing module without changing behavior | [references/02-behavior-preserving-refactor.md](references/02-behavior-preserving-refactor.md) |
| Harden local-only code for production deployment | [references/03-production-hardening.md](references/03-production-hardening.md) |
| Core principles vocabulary (The Nine Laws) | [references/nine-laws.md](references/nine-laws.md) |
| Anonymised before/after worked transformation | [references/worked-example.md](references/worked-example.md) |

Typical progression: **01 (analyze & get human pick) -> 02 (stepwise refactor) -> 03 (production hardening)**.

## Ordered Movement & Iron Rules

1. **Safety Net First:** Ensure existing tests pass (or add characterization
   oracle fixtures from real inputs before moving a single line).
2. **Make Boundaries Visible:** Separate mixed jobs (`read / convert / validate / decide / persist / respond`) into a straight one-line data flow.
3. **Push Policy to One Boundary:** Validators/calculators return pure findings;
   only the entry handler decides status codes, aborts, or side-effect gates
   immediately before the write.
4. **Delete Over Add — With Proof:** Justify every added line. Before deleting
   any symbol/file/config, paste usage-search output across source, configs,
   route/registry tables, dynamic lookups, and tests proving zero consumers.
5. **Proximity & Names Last:** Scope helpers/constants next to their consumer,
   keep internals private, name actions with domain verbs. Never polish a
   broken floor plan first.

## Do's & Don'ts
- **DO** stop after `01-smell-review` so the human architect selects which
  moves enter scope; execute one commit-sized boundary move at a time.
- **DON'T** alter observable behavior without explicit human sign-off and a
  separate `test-driven-development` ticket.
- **DON'T** chase raw line-count reduction (code golf) or invent single-caller
  "clean architecture" layers.

## Exit Gate
Call sites, tests, and owning docs updated; pasted zero-consumer evidence for
every deletion; oracle/valid/invalid/empty tests green; zero lint suppressions
or weakened checks; measurably fewer concepts to hold in mind.
