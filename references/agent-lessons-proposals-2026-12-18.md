# Proposed playbook improvements — lessons from a multi-ticket agent session

Status: **PROPOSAL for human review.** Nothing here is binding until the owner
merges it. Each item names the gap, the evidence (what went wrong or nearly
went wrong), and a concrete change. Product-neutral on purpose.

## 1. Skills must be re-loaded per ticket, not remembered
- **Gap:** over a long session the agent worked from remembered rules and never
  re-opened the skill files; review and ledger steps were silently skipped.
- **Change:** `se-cycle` gets an entry gate: "At the start of every ticket, load
  `se-cycle`, `test-driven-development`, `git-branching` (and `mr-delivery`
  before opening an MR). State in the first progress note that this was done."
  `verify-checklist.mjs` could check that the exit template contains the line
  `Skills loaded: …`.

## 2. Briefing template for read-only analyst subagents
- **Gap:** analyst subagents were briefed ad hoc; their reports were partly
  stale (two "open" defects were already fixed on the live base).
- **Change:** add `skills/se-cycle/references/analyst-brief.md`: (a) pin the
  exact base commit, (b) require `file:line` evidence per claim, (c) require a
  "already fixed on base?" check, (d) forbid writes, (e) output as a claim list,
  never as a verdict. Reinforce existing rule: an agent's report is a claim;
  the lead re-checks against code.

## 3. Lint and typecheck gate before EVERY commit, red-test commits included
- **Gap:** a red-test commit carried unused imports; lint failed and was fixed
  only in the fix commit, so the red commit alone is not CI-clean.
- **Change:** `test-driven-development`: "Red commits must still pass
  lint/typecheck; only the new tests may fail."

## 4. Commit before you mutate
- **Gap:** uncommitted fix was destroyed by `git checkout -- <file>` while
  setting up a mutation check.
- **Change:** `test-driven-development` and `git-branching`: "Never restore or
  reset files that hold uncommitted work. Commit (or WIP-commit) first, then
  mutate; revert the mutation with a second commit-free `git diff`-verified
  restore of a known-good copy."

## 5. Mutation-check recipe (guard really guarded?)
- **Gap:** "tests pass" was reported without proof each guard is covered.
- **Change:** add a short recipe to `test-driven-development`: for each new
  guard, remove/invert it, run the focused test, require ≥1 red, restore, and
  record `guard → #red` in the MR. If removing a rule changes nothing, say so
  in the code (unreachable or redundant) rather than adding a fake test.
  Shell note: loop over file lists with arrays, not space-joined strings.

## 6. Per-AC verdict table as the QA exit template
- **Gap:** QA results were prose.
- **Change:** `qa-acceptance` exit template becomes a table:
  `AC | environment | artifact id | method | verdict (PASS/FAIL/NOT-RUN) | evidence`.
  `NOT-RUN` must be listed explicitly and blocks "verified" wording.

## 7. Security-relevant changes are never `lean`/"standard track" by default
- **Gap:** a sanitizer-allowlist change was classified `lean` by the agent
  alone.
- **Change:** `se-cycle` calibration: any change to sanitizing, authz, input
  bounds, or parsing of untrusted data defaults to `full` unless the human
  owner downgrades it in writing.

## 8. Defect-class sweep after each fix
- **Gap:** the same defect class (unbounded request body) existed on sibling
  routes; found only by a later manual sweep.
- **Change:** `systematic-debugging` step "sweep": after the root-cause fix,
  grep for sibling call sites of the same pattern and either fix them in the
  same series (separate commit) or file a follow-up ticket per site group.

## 9. Local-QA recipe (throwaway environment)
- **Gap:** each live check re-discovered the same setup pitfalls.
- **Change:** add `skills/qa-acceptance/references/local-qa.md`: throwaway DB
  per run, random encryption key per run, local auth-bypass profile only for
  local runs (note that strict profiles switch routes off), mutating API calls
  need a matching Origin header, key/credential files mode 600 and shredded at
  the end, kill only own PIDs, drop the DB afterwards.

## 10. Secrets pasted into chat
- **Gap:** API keys and CLI secrets were pasted into the conversation.
- **Change:** `secrets-handling`: "If a secret appears in chat: use it only
  from a mode-600 temp file, never echo it, shred the file at the end, and
  tell the owner to rotate it because chat history keeps it."

## 11. Tracker gateway rejects (HTTP 403 on create)
- **Gap:** ticket creation was blocked by a gateway for texts with code
  snippets or error lines; unclear whether to retry or bypass.
- **Change:** `ticket-definition`/`issue-triage`: "If the tracker gateway
  rejects a create, do not bypass it. Keep the text in the review folder, tell
  the owner, and file it by hand."

## 12. Reference-file hygiene
- `references/glm53-gap-analysis-2026-12-09.md` is a dated one-off analysis;
  move it to an `archive/` folder or drop it so `references/` holds only
  evergreen material.
- Pending CI-gate ideas (if still tracked in a separate note) should be folded
  into `ci-gates` as a "planned gates" section, each with the evidence that
  motivated it.

## 13. Image/base-image policy failures
- **Gap:** every PR build failed because the registry's vulnerability policy
  blocked the pinned base image; classification took long.
- **Change:** `ci-gates`/`security-hardening`: "Classify a CI failure by the
  first log line that names the cause. A registry-policy block on a base image
  is an infrastructure ticket, not a code defect: do not change code, do not
  weaken the gate; file a pin-update task and wait for a passing mirror."
