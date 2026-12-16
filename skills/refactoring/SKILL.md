---
name: refactoring
description: "Execute behavior-preserving code cleanup strictly bounded by a tool finding list or approved review plan — one kind of change per commit, green suite before and after, never mixed with behavior changes."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "refactor"
  tier: "economy"
  triggers: "lint findings, static analysis cleanup, rename, restructure without behavior change, coverage addition"
---

# Refactoring (Behavior-Preserving Step Discipline)

Refactoring changes internal structure, **never observable behavior**. Fix the
scoped findings and stop — drive-by cleanup inflates diffs and hides regressions.

## Scope Boundary with Sibling Skills
- **Preventing mess upfront before coding:** use `skills/system-design`.
- **Fixing a bounded linter/analyzer/coverage list:** this skill governs alone.
- **Simplifying a messy, hard-to-understand module:** `skills/complexity-reduction`
  selects *what* moves to make (approved by the human), and this skill governs
  *how* each step executes safely.

## Ordered Checklist

1. **Prove Green Baseline First.**
   - Run the full relevant test suite, type-check, and linter on the untouched
     base; record exact pass counts.
2. **Lock Scope to the Explicit Finding List.**
   - Fix **only** the N findings named in the analyzer report or approved
     `complexity-reduction` plan (plus any new lints your edit triggered).
   - Coverage-addition tasks touch **zero production code** unless a new test
     exposes a real defect — in which case stop and split out a separate
     bugfix commit/ticket via `test-driven-development`.
3. **Commit One Kind of Move at a Time.**
   - Never mix behavior changes and refactors in the same commit (or MR, when
     nontrivial).
   - Re-run tests after every move. If an existing test expectation must
     change to get green, **STOP** — you altered behavior, not structure.
4. **Record Equivalence Evidence.**
   - Cite in the MR: exact finding count resolved, commits per move, and
     before/after suite output proving identical behavior.

## Do's & Don'ts
- **DO** revert immediately if a structural step breaks tests instead of
  patching test assertions to match.
- **DON'T** add speculative abstractions, wrappers, or renames outside the
  agreed finding list.
