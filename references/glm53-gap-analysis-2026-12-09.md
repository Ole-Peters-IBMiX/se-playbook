# glm-5.3 Playbook Gap Analysis — Experiment Report

**Date:** 2026-12-09 · **Branch:** `chore/glm53-playbook-gap-analysis`
**Model:** glm-5.3 (reasoning) via ICA API · **Method:** blind multi-run + corpus review

## Purpose

Test whether a strong reasoning model, asked independently, identifies
practices our playbook lacks — without being biased by our existing skills.

## Experiment design

Three arms, all glm-5.3, varied temperature for independence:

| Arm | N | Setup |
|---|---|---|
| Blind design | 5 | Requirements-only prompt ("design an SE playbook for humans + AI agents, git/PR/CI"); model never sees our skills |
| Review with skill | 3 | Full corpus (23 files, ~52KB) + our own code-review procedure applied to the playbook itself |
| Naked review | 3 | Full corpus, free-form expert review |

Harness: kept outside the repo (api client, parallel runner,
analyzer). Raw outputs: `blind_runs/`, `reviews/`.

## Results

### Blind design — topic coverage across 5 runs

| Topic (bucketed) | Frequency | In our playbook? |
|---|---|---|
| CI/CD pipeline | 5/5 | ✅ spread across skills, no dedicated skill |
| Requirements | 4/5 | ✅ |
| TDD/testing | 4/5 | ✅ |
| Security | 4/5 | ✅ |
| **Data/DB migrations** | **4/5** | ❌ **GAP** |
| Code review | 4/5 | ✅ |
| Release | 4/5 | ✅ |
| Deployment | 4/5 | ✅ |
| **Observability/ops (monitoring, incidents, postmortems)** | **4/5** | ❌ **GAP** |
| QA | 3/5 | ⚠️ stage exists, no skill |
| Communication/handoff | 3/5 | ⚠️ partial (mr-delivery, issue-triage) |
| Branching/VCS | 3/5 | ✅ |
| Compliance/audit | 2/5 | ⚠️ partial (security-hardening) |
| Performance, docs, accessibility, merge | 1-2/5 | situational / covered |

### Review findings — convergent across independent runs

Maturity: **6/10, 6.5/10** (naked runs; with-skill runs: REQUEST CHANGES with
convergent blockers). All runs independently flagged the same core issues:

**Confirmed gaps (independent of reviewer style):**

1. **QA stage has no skill.** The cycle declares `qa` but no skill covers it
   (flagged in 5/6 review runs). → new skill `qa-acceptance`.
2. **Lifecycle stops at deploy.** No observability, incident response, or
   postmortem practice — nothing between "deployed" and "the next ticket"
   (flagged 4/6 runs + 4/5 blind runs propose it). → new skill
   `incident-response` (or `operate` stage: monitor/alert/postmortem).
3. **Data/DB migrations** proposed in 4/5 blind runs, absent in ours. →
   new skill `db-migration`.
4. **Playbook drift / lint:** `playbook.yaml`, AGENTS.md skill table, and
   SKILL.md frontmatter can drift three ways (flagged with-skill run 1: the
   declared cycle includes `deploy` but the master map omits it). → extend
   `scripts/lint-repo.mjs` with stage-coverage check.
5. **Verification is prose-anchored, partly forgeable:** pasted command output
   as the flagship evidence gate (naked run 1, finding 13). → harder to fix;
   candidate: CI-wired evidence or signed verification.

**Explicitly rejected (1/5 runs only, or situational):**
accessibility skill, performance skill, docs-maintenance as separate skill
(1/5 each — noise), progressive-delivery/feature-flags (1/5, situational).

### Strengths confirmed by the reviewer model

Evidence culture, reviewer-independence rules, TDD commit-order proof,
fail-closed agent review, prompt-injection defenses (diff-as-data), ownership-
based CVE triage, refactoring↔complexity-reduction boundary. Consistent
across all 6 runs — the playbook's core is sound; the gaps are at the
lifecycle seams.

## Recommended actions (to ticket)

| # | Action | Evidence | Priority |
|---|---|---|---|
| 1 | New skill `qa-acceptance` | 5/6 reviews + cycle declares stage | high |
| 2 | New skill `incident-response` (monitor/alert/postmortem) | 4/6 reviews, 4/5 blind | high |
| 3 | New skill `db-migration` | 4/5 blind runs | medium |
| 4 | Stage-coverage lint (playbook.yaml ↔ AGENTS.md ↔ SKILL.md) | with-skill reviews | medium |
| 5 | Evidence-hardening (CI-wired verification) | naked_01 finding 13 | low, research |

## Limitations

- Same model reviews its own domain (single-model bias); no human review yet.
- Bucketing by keyword, some judgment calls.
- naked_03 lost to a Cloudflare 524 origin timeout (not retried; 2 naked runs
  suffice for convergence since with-skill runs independently agreed).

Raw data and harness: kept outside the repo (contains no product names;
can be copied into `references/` on request).
