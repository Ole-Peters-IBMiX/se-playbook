---
name: release-flow
description: "Promote work cleanly from feature branches through integration to release tags — verifying live base branches, re-measuring multi-MR conflicts after every merge, and keeping hotfixes synced in both directions."
compatibility: "Git repository; git >= 2.38 required for merge-tree conflict checks"
metadata:
  stage: "verify"
  tier: "economy"
  triggers: "release flow, promotion, cut a release, tag version, which branch to base on, hotfix"
---

# Release Flow (Integration -> Main -> Tag)

## Branch Topology (Adapt Names, Keep Shape)
- **`main` / trunk:** always releasable, protected.
- **Integration branch:** moving target where MRs land (`main`, `stage`, or a
  release branch during freeze — confirm which is active before branching).
- **Work branches:** short-lived `feat/*`, `fix/*`, `chore/*` rebased onto the
  live integration branch.

## Ordered Checklist

1. **Confirm Active Integration Base Before Branching or Merging.**
   - Run `git fetch` and verify latest merges. Whenever the team switches the
     active target branch, rebase local open branches immediately.
2. **Re-Measure Conflicts Across Open MRs After Every Merge.**
   - When multiple MRs are queued simultaneously, run
     `git merge-tree --write-tree --name-only <target> <mr>` (**requires git
     >= 2.38**; older git versions silently run a different mode) after each
     merge lands and update the merge order accordingly.
3. **Promote Integration -> `main` -> Signed/Annotated Tag.**
   - A merge to integration is **not** a release. Release = verified `main`
     build + artifact smoke test + version bump & tag referencing the release
     ticket/PR + release notes.
4. **Handle Cherry-Picks & Hotfixes Safely.**
   - Cross-branch cherry-picks are for **bugfixes only** (never features) and
     always pass `-x` to record the source SHA.
   - **Hotfix path:** branch from the deployed release tag, TDD the fix, and
     merge back to **both** `main` and the active integration branch so the
     next release cannot regress it.

## Exit Gate
PR CI green on integration; post-merge build + artifact smoke test green on
`main`; tag points to verified commit with ticket reference.
