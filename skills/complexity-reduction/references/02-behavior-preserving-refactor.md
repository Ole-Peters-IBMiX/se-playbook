# 02 — Behavior-Preserving Refactor (the motor)

**When:** actually change an existing repo to reduce complexity,
**without changing behaviour**.
**Precondition:** there are tests, or you add a safety net first.

## Safety net first
- If tests are thin, add a **characterisation/oracle test** before
  refactoring: capture current output for a few real inputs, assert the
  refactor keeps it identical (an old/new fixture pair from real data,
  not invented examples).
- Run the smallest relevant tests while editing; run the full gate
  before declaring a step done.
- A failing test mid-refactor = you changed behaviour → stop, report, do
  not "fix" the test to match.

## Sequence (do in this order)
1. **Boundaries first.** Split by job: read / convert / validate /
   persist / respond. Move code to its home; keep behaviour identical.
2. **One decision boundary.** Make calculation (findings) and policy
   (status code / abort) separate. The decision lives in the handler
   only. Validators return data; they do not raise/decide.
3. **Delete aggressively — with pasted no-consumer evidence** (usage
   search over source, config, route tables, tests; dynamic references
   included). Remove single-use wrappers, unused helpers,
   speculative rules, dead modules, over-granular exception lists.
   Justify anything you add.
4. **Single transformation point.** Convert a value exactly once, where
   it is first needed; reuse already-extracted values instead of
   recomputing.
5. **Proximity & names last.** Move helpers/constants to their consumer,
   scope tightly, make actions verbs, keep internals private.

## Step discipline
- One boundary per step. Each step: edit → tests green → summary of
  which principle applied and which tests prove it → stop for review.
- Keep a running "before/after" line or behaviour count so the reduction
  is visible.
- Full-suite-green per step and one-kind-of-change-per-commit per the
  `refactoring` skill — this playbook chooses *what*, `refactoring`
  enforces *how*.

## Backend vs frontend notes
- Backend: split handlers/services/persistence; keep DB column facts in
  one model file.
- Frontend: split data-fetch / transform / component / render; keep
  state derived in one selector; same "delete + one decision boundary"
  rules apply.

## Done
- No obsolete code left; call sites and the owning doc updated.
- Oracle/characterisation tests pass unchanged → behaviour preserved.
- Every remaining abstraction has a real second user.
