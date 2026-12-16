---
name: writing-plans
description: "Turn a ticket contract and system design into bite-sized, mechanically executable tasks with exact file paths, red-first test commands, and commit boundaries before writing production code."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "plan"
  tier: "reasoning"
  triggers: "multi-file change, multi-step ticket, write implementation plan, break into tasks"
---

# Writing Plans

Written **after** the ticket contract (`ticket-definition`), branch
(`git-branching`), and design record (`system-design`) exist, and **before**
any production code is edited. A plan must be clear enough that a smaller or
separate execution agent can run it mechanically without guessing a single path
or command.

Trivial single-file, single-commit changes may skip this file, never TDD,
`secure-coding`, or `code-review`.

## Ordered Checklist

1. **Verify Preconditions & Baseline Command.**
   - Confirm exact test, type-check, and lint commands in the repository by
     inspecting config/scripts (never invent runner flags).
2. **Order Tasks Bottom-Up by Dependency.**
   - Pure types/schemas/tables -> boundary parsers & guards -> pure domain
     functions -> persistence/wiring -> UI/API integration & negative/abuse
     end-to-end tests.
   - Isolate DB migrations (`skills/db-migration`) or pure refactors
     (`skills/refactoring`) into their own separate PR/plan when required.
3. **Specify Every Task Using [assets/implementation-plan.template.md](assets/implementation-plan.template.md).**
   - Each task names: exact files touched, the **red test** written first
     (positive + security/invariant probe), minimal implementation move, exact
     verification command + expected output, and commit message.
   - Every task ends with a green test suite — never "half-wired broken state".
4. **Persist & Review Before Coding.**
   - Save the plan as a ticket comment or plan artifact (never chat-only).
   - **Write zero production code while planning.** Mixing planning and coding
     hides scope drift inside ad-hoc edits.

## Do's & Don'ts
- **DO** cap total task count to the smallest sequence that delivers the
  contract cleanly; merge artificial micro-steps that cannot pass tests alone.
- **DON'T** write vague steps like *"update service and add validation"*;
  name exact file paths, symbols, and assertions.

## Exit Gate
A reader unfamiliar with the chat can execute Task 1..N verbatim without
asking a clarifying question.
