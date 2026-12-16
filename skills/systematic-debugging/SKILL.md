---
name: systematic-debugging
description: "Find and prove the root cause BEFORE writing any fix — reproduce deterministically, read full logs, isolate by bisection/comparison, state a one-sentence mechanism, fix at the root, and sweep the defect class."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "debug"
  tier: "reasoning"
  triggers: "unexpected failure, failing test, regression, flaky behavior, broken build"
---

# Systematic Debugging (Root Cause Before Fix)

Guess-and-patch debugging wastes cycles and masks defects. Follow these 7
steps in strict order without editing production code during steps 1–4.

## Ordered Checklist

1. **Reproduce Deterministically.**
   - Obtain an exact command or request that triggers the failure reliably.
   - Cannot reproduce yet? Gather logs/inputs/config differences — **never
     patch an unreproduced symptom**.
2. **Read the Full Error & Layer.**
   - Read the first real failure in the full trace/log, not the summary line.
     Identify the exact boundary (auth, config, network, schema, race, code).
   - If a CI stage failed, classify code vs. platform failure first (see
     `skills/ci-gates`).
3. **Isolate by Diff or Bisect.**
   - Use `git bisect` for regressions, or diff environment/credentials/boot
     wiring against a known-good case (*"works locally, fails in CI"* is
     almost always config, permissions, or divergent boot wiring).
4. **State the Mechanism in One Falsifiable Sentence.**
   - Format: *"X fails because Y at `file:line`, which is visible in Z."*
   - Confirm by prediction (e.g. a read-only probe or log line) before
     changing code. If you cannot write this sentence, stay in Step 3.
5. **Fix at the Root Source.**
   - Converge divergent code paths into one shared source of truth; symptom
     band-aids on callers are rejected.
6. **Lock In With a Red-Without-Fix Regression Test.**
   - Turn the reproduction into an automated test (`skills/test-driven-development`),
     confirm it is **red without the fix** and **green with the fix**.
7. **Sweep the Defect Class Across the Codebase.**
   - Grep the repo for the same structural mistake (same missing guard,
     unreleased handle, unawaited call, wrong order). Fix every small hit in
     this branch or open linked tickets listing every remaining location.

## Do's & Don'ts
- **DO** re-count every reported metric or row count directly from source.
- **DON'T** stack a second speculative patch on top of a failed first patch
  — revert the failed hypothesis completely first.

## Circuit Breaker (Anti-Spin Rule)
If **3 distinct hypotheses** fail to explain or reproduce the issue, **STOP**
coding immediately. Record the reproduction steps, full error output, and all
3 falsified hypotheses in the ticket, and escalate to a reasoning model or
human owner.
