---
name: git-branching
description: "Branch naming, live target verification, diff purity, TDD commit ordering, owner identity, and squash-merge discipline for shared git repositories."
compatibility: "Git repository; git >= 2.38 recommended"
metadata:
  stage: "branch"
  tier: "economy"
  triggers: "create branch, commit, rebase, force-push, merge, check diff purity"
---

# Git Branching & Commit Discipline

## Ordered Checklist

1. **Verify Live Integration Target & Owner Identity.**
   - Run `git fetch` and confirm the **current integration branch** MRs target
     (e.g. `main`, `stage`, or an active release branch during freeze).
   - Configure repo-local git author/committer to the **human owner's name and
     email** before the first commit (tool/bot identities never enter history).
2. **Cut One Type-Labeled Branch per Ticket.**
   - Format: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`, `docs/<slug>`,
     `test/<slug>` matching the ticket type.
   - Never commit directly on `main` or any shared integration branch. One
     ticket at a time, one branch at a time.
3. **Commit in TDD Order with Scoped Messages.**
   - Format: `<type>(<scope>): <imperative summary> (<ticket-ref>)`.
   - **Commit the failing test BEFORE the implementation fix** so git history
     carries the red-first proof (cite the test commit SHA in the MR).
   - Keep behavior changes and refactors in separate commits.
4. **Enforce Pre-MR Base & Diff Purity Gate (Mandatory Before Opening/Updating MR).**
   - Check `git merge-base HEAD origin/<target>`; if stale or conflicting,
     rebase onto `origin/<target>`.
   - Run `git diff --stat origin/<target>..HEAD`: it must list **ONLY** this
     ticket's own files. Unrelated files mean a wrong base — rebase onto the
     real target before opening the MR. Re-run after any post-rebase commit.
   - Verify authorship: `git log origin/<target>..HEAD --format='%an <%ae>'`.
5. **Squash-Merge & Clean Up.**
   - Squash-merge with the ticket reference only after independent review,
     green CI on the merge result, and QA sign-off per `skills/qa-acceptance`.
   - Delete the feature branch and re-verify DoD on the merged commit.

## Do's & Don'ts
- **DO** use `git push --force-with-lease` (never bare `--force`), and **only**
  on your own feature branch. Notify active reviewers whenever SHAs change.
- **DON'T** rewrite history on shared integration or release branches.
- **DON'T** bundle unrelated drive-by edits into a ticket branch.
- **DON'T** restore, reset, or overwrite files with pending work, including
  staged or untracked changes. For temporary experiments, use a disposable
  checkout of the exact intended snapshot or an isolated copy that includes
  needed uncommitted edits. Do not commit unrelated work to make it safe.
