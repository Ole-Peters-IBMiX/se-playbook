# Re-Reviews, Fix Commits, Stacked MRs & Helper Verification

Load when reviewing an updated branch, a conflict resolution, a stack of MRs,
a bundle MR, or when using parallel helper agents to inspect a large diff.

## 1. Re-Review After Merge, Rebase, or Conflict Resolution
- First verify which of the MR's own files stayed identical to the already
  reviewed commit by comparing git blob IDs (`git rev-parse <old_sha>:<path>`
  vs. `<new_sha>:<path>`), then read **in full** every file resolved by hand.
- A merge commit also pulls in commits reviewed elsewhere: verify they arrived
  with unchanged blob IDs. **Authorship rule:** if the current reviewer wrote
  any commit brought in by that merge, they count as an author of this MR and
  another independent reviewer must approve.

## 2. Reviewing Fix Commits
- A fix commit is new code and gets reviewed with the same rigor as the
  original diff.
- Inspect **every** file touched by the fix commit — flag any file modified
  without a corresponding review finding explaining it.
- Compare test counts before and after on touched test files: **a deleted or
  weakened test turns nothing red** and is a Blocker unless justified.

## 3. Stacked MRs & Bundle MRs
- **Stacked MRs:** Review each layer bottom-up against its own immediate base.
  A security or correctness fix sitting in Layer 2 does **not** make Layer 1
  safe to merge alone — either move the fix down into Layer 1 or merge them
  atomically together.
- **Bundle MRs (an MR containing several open MRs):**
  - Review each constituent part individually against its own base first.
  - Measure commits unique to the bundle via reachability:
    `git rev-list <target>..<bundle> ^<part1> ^<part2> ...` (never by
    test-merging stacked/overlapping parts into a temp branch, which creates
    artificial conflicts).
  - Verify the bundle carries each part's **current** HEAD SHA, not a stale
    earlier snapshot, and repeat guard-removal mutation tests on the **bundle
    HEAD** because merged neighbors can shadow or bypass an isolated guard.

## 4. Verifying Helper-Agent Reports
When delegating read-only diff slices to helper subagents:
- Give helpers the diff slice and neutral questions — **never** your expected
  conclusion.
- Re-open every `file:line` cited by a helper before putting it into a review
  verdict (hallucinated paths/symbol names mean the helper wrote from memory).
- Re-run every behavioral claim (*"throws", "unbounded", "uncaught"*) with a
  passing control + probe; drop unreproducible claims instead of softening them.
- Carry the helper's **Not Read** list directly into your verdict's **Not
  Verified** section.
