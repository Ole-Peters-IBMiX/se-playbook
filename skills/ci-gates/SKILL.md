---
name: ci-gates
description: "Keep the CI pipeline trustworthy — enforce documented blocking gates, verify the merged result rather than stale branch tips, quarantine flaky tests with tickets and deadlines, and separate code failures from platform failures."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "verify"
  tier: "economy"
  triggers: "pipeline, build fails, CI gate, flaky test, merge check, green build"
---

# CI Gates (Pipeline Discipline)

**Core rule: a green build you cannot explain is not green.** The pipeline
enforces the playbook's gates and receives the same review rigor as production
code. For diagnosing infrastructure vs. code failures, read
[references/ci-cd-failure-patterns.md](references/ci-cd-failure-patterns.md).

## Ordered Checklist (When Defining or Debugging CI)

1. **Verify Documented Blocking Gates Match Reality.**
   - Every blocking stage (build, unit/integration tests, lint, type-check,
     secret/security scan) is documented in-repo and verified against actual
     platform enforcement. Non-blocking stages are labeled **reporting only**.
2. **Verify the Merge Result, Not Just the Branch Tip.**
   - CI must run on `target + branch` (merge queue / merge-result pipeline)
     or re-trigger and block before completion.
3. **Classify Red Builds Before Touching Code.**
   - Inspect the first real error line in the console log (never the summary
     badge) and classify via [references/ci-cd-failure-patterns.md](references/ci-cd-failure-patterns.md):
     - **Code failure** -> enter `skills/systematic-debugging`.
     - **Pipeline/platform failure** (registry auth, runner pool, stale branch
       pipeline file, scanner glob collision) -> file a platform/DevOps ticket
       with the log excerpt; **never** weaken a gate or swap to an unapproved
       registry to turn CI green.
4. **Quarantine Flaky Tests — Never Rerun-Until-Green.**
   - Reproduce locally if possible; quarantine only with a linked fix ticket
     and explicit deadline. Blindly clicking re-run is banned.
5. **Review Pipeline Changes With Extra Scrutiny.**
   - Any removal or relaxation of a CI check requires its own dedicated,
     explicitly justified change approved by a human owner.

## Exit Gate
 Blocking gate list matches platform config; merge-result build is green;
zero unquarantined flakes; zero silent gate removals.
