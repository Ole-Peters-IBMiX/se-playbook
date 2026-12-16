---
name: qa-acceptance
description: "Verify merged changes against positive and negative acceptance criteria on a real running environment — matching evidence to the user/API surface, confirming deployed artifact SHA, and stating local-run limits honestly."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "qa"
  tier: "any"
  triggers: "QA, acceptance testing, verify on staging, after merge, before release"
---

# QA / Acceptance (Running-System Gate)

**Core rule: acceptance criteria never exercised on a running system are
untested hypotheses.** Tester != author and != code reviewer; for agent-assisted
QA, a named human confirms the verdict of record.

## Ordered Checklist

1. **Validate Criteria & Target Identity.**
   - Read all positive and abuse ACs from the ticket. Missing or untestable
     criteria -> return to `skills/ticket-definition` (never improvise ACs).
   - Confirm the running environment's deployed artifact/version ID matches
     the exact merge commit SHA (never test a stale deployment).
2. **Execute Positive & Abuse Criteria Against the Real Surface.**
   - **Backend/API/CLI:** capture verbatim request/command + response/status +
     persisted state check.
   - **UI/Frontend:** capture **visual artifacts** (screenshots or video
     referenced by path/link) covering happy path, empty/loading/error/forbidden
     states, and keyboard/interaction flows. Memory-based visual claims are
     inadmissible.
   - **Guard/abuse paths:** run the unauthorized caller, forbidden entity
     state, over-limit payload, and concurrent duplicate request on the target;
     record expected vs. observed outcomes.
3. **Run Critical-Path Regression Smoke Set.**
   - Classify any failure against baseline (`new` vs. `pre-existing`). Any
     `FAIL` on a ticket AC or new regression **reopens the ticket to
     `in progress`** — never "fix forward" directly on a release branch.
4. **Disclose Local-Run Limits Honestly (When Staging Is Unavailable).**
   - A developer-box run (`local, <what is faked: single process, mock IdP,
     in-memory DB>`) proves local behavior only and is **not** staging QA.
     List per criterion what still awaits the declared target environment.

## Exit Gate
Complete [assets/qa-verdict.template.md](assets/qa-verdict.template.md). Work
advances to release only when every AC is `PASS` on the declared environment
(or carries a named human owner waiver).
