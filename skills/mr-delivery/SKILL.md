---
name: mr-delivery
description: "Package, document, and land a merge/pull request — enforcing code-backed safety claims, full consumer accounting for shared contracts, consolidated agent review ledgers, zero hedged claims, and post-merge verification."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "merge"
  tier: "economy"
  triggers: "open MR, open PR, write PR description, post review ledger, respond to review, merge branch"
---

# MR / PR Delivery

Use [assets/mr-description-and-ledger.template.md](assets/mr-description-and-ledger.template.md)
for the MR body and the converged pre-review ledger comment, or drop
[assets/pull-request.template.md](assets/pull-request.template.md) directly
into `.github/PULL_REQUEST_TEMPLATE.md` in target repositories.

## Ordered Checklist

1. **Rebase & Prove Diff Purity First (`skills/git-branching`).**
   - Rebase onto the live integration target *before* requesting review.
   - Keep the MR in **Draft** until CI is green, self-review is complete,
     agent review rounds have converged, and the description is complete.
2. **Write an Evidence-Backed MR Description (English).**
   - Story & root cause, commit list (including the red-first test SHA),
     security/invariant posture, verbatim test/typecheck/lint outputs, and an
     explicit **"Not in this MR"** list.
   - **Every safety or behavior claim cites `file:line`:** claims like *"off by
     default"* or *"requires owner role"* without an enforcing `file:line` are
     prose, not controls.
   - **Shared format/schema changes name every consumer:** list every component
     reading or writing the changed contract; each is either updated in this MR
     or marked intentionally unchanged with a test pinning that behavior.
   - **Ban hedged measurements:** words like *"probably"*, *"likely"*, or
     *"should"* on latency, memory, size, or safety mean unmeasured — measure
     before/after on identical input or label explicitly **Not Verified**.
3. **Post One Consolidated Review Ledger (After Agent Rounds Converge).**
   - Post once in English summarizing: head SHA, AC evidence + guard-removal
     red proofs, per-round reviewer model/owner + `adversarial-review` coverage,
     finding dispositions (confirmed + fixing SHA vs. rejected + reason), open
     nits, and explicit **Not Verified** items.
4. **Respond to Human Review Cleanly.**
   - Answer every comment with an in-branch fix commit (TDD) or written
     rationale; resolve threads **only after** the fix commit is pushed.
5. **Merge & Post-Merge Verification.**
   - Record the QA gate and link the receipt: `PASS`, `BLOCKED` (with next
     action), or `WAIVER ACCEPTED` (with the project's approval reference).
     See the exit gate in `skills/qa-acceptance`. Do not treat an accepted
     waiver as a passing test.
   - Merge only after human reviewer approval, green CI on the merge result,
     and QA sign-off. A project-accepted QA waiver can satisfy only the
     checks it covers; it cannot replace CI or another required approval.
   - Re-read the merged commit on the target branch, re-run the test suite, and
     close the ticket with permanent MR + commit links.
