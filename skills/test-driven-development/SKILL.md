---
name: test-driven-development
description: "Implement features and fixes via strict Red-Green-Refactor — committing failing tests first, driving real runtime boundaries, proving guard order, object ownership, concurrency, fail-closed paths, and tight route bounds before declaring done."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "tdd"
  tier: "any"
  triggers: "implement feature, fix bug, behavior change, write regression test, TDD"
---

# Test-Driven Development (Implementation & Proof)

Load `skills/secure-coding` alongside this skill whenever touching routes,
inputs, permissions, state transitions, files, DB, network calls, or AI tools.

## Ordered Checklist (No Shortcuts)

For any deliberate mutation below, use a disposable copy of the exact code
under test, including relevant pending edits. Never restore or reset the
original workspace to prepare or undo a mutation.

1. **Red First (Commit Before Fix).**
   - Drive the real runtime entry point (router/handler/CLI/component — never
     hand-injected internal state) with a test that reproduces the missing
     behavior or bug symptom, plus required negative/abuse probes.
   - Run the test and **watch it fail** for the expected reason.
   - If a test for a suspected defect passes on the first run without code
     changes, either the defect is not real (record that and keep the guard)
     or the test missed the path — intentionally break the production behavior
     to prove the test actually catches it.
   - Commit the failing test (`test(<scope>): ...`) so git history records red
     before green.
2. **Green (Minimal Root-Cause Change).**
   - Write the smallest change at the root cause that turns the suite green.
   - If two boot/code paths diverged, converge them into one shared source
     rather than patching both sides. Zero drive-by refactors in this step.
3. **Prove Mandatory Invariant & Security Tests.**
   - **Control + Probe pair:** Every negative/abuse test shares the same file
     and valid shape as a passing positive control, differing **only** in the
     violated invariant (so setup errors never masquerade as guard passes, and
     negative output assertions verify the run actually produced output).
   - **Order of checks on input routes:** An unauthorized caller sends an
     oversized or malformed body -> assert `401/403` **AND** that the server
     pulled near-zero bytes from the stream (proving auth ran before reading).
   - **Tight per-route limit bounds:** Assert bytes read <= `route_limit +
     framing_margin + small_read_ahead` (not a loose fraction of a huge body).
     Point the route at a larger sibling limit briefly to see the test go red.
   - **Object-level & state access:** User A requests/mutates User B's object
     and Tenant B's object -> `403/404`; action on forbidden lifecycle state
     -> rejected with zero mutation.
   - **Concurrency on check-then-act:** Fire two identical requests
     simultaneously -> assert **exactly one** side effect. Document in the
     ticket if an in-memory guard does not hold across multiple instances or
     restarts.
   - **Fail-closed:** Stub auth, validation, or limit checks to throw/time out
     -> assert request is denied, never passed through.
   - **UI completeness (when user-facing):** Cover `loading`, `empty`,
     `populated`, `validation-error`, and `forbidden/fault` states.
4. **Break-the-Guard Confirmation.**
   - Temporarily invert or comment out the new fix/guard (ensuring the edit
     hits real code, not a comment) and confirm the new test turns **red**,
     then restore cleanly. For high-value state machines, scoring, or security
     logic, apply targeted mutation testing.
5. **Refactor While Green.**
   - Clean up names/duplication (`skills/refactoring`) in a separate commit
     with tests staying green.
6. **Full-Suite Baseline Verification Before Push.**
   - Run the **entire** test suite, type-check, and linter (catching global
     inventory/characterization tests). Compare against the base commit and
     record `zero new failures vs baseline @ <sha>`.

## Do's & Don'ts
- **DO** update changed-behavior tests in the same commit as the contract
  change when the ticket intentionally alters existing behavior.
- **DON'T** write tests *after* the fix just to check a box.
- **DON'T** mock away the database query, validator, router, or serializer
  where the real bug or guard lives.
- **DON'T** delete, skip, or weaken an existing test to force green.

## Circuit Breaker
If a test fails unexpectedly twice after edits, **STOP** guessing and switch
to `skills/systematic-debugging`.

## Exit Gate
Complete [assets/tdd-verification.template.md](assets/tdd-verification.template.md)
with verbatim command outputs and commit SHAs before `skills/code-review`.
