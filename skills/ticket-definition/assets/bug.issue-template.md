---
name: Bug
about: Shipped behavior deviates from specification or invariants — reproduce and prove root cause before fixing
title: "[BUG] "
labels: ["type/bug"]
---
<!-- SECURITY STOP: Never file exploitable vulnerabilities or leaked credentials in public issues.
     Route immediately to the private security channel and skills/secrets-handling. -->
Priority: `<P0 | P1 | P2 | P3>` · Criticality: `<standard | critical>` · Found in: `<version or commit SHA>` · External ref: `<id or none>` · Branch: `fix/<slug>`

## 1. Steps to Reproduce (Cold-Replayable)
1. `<exact setup / environment / input>`
2. `<exact command, request, or UI action>`

## 2. Expected vs. Actual (Plain Language for Outsiders)
- **Expected:** `<what should happen and why>`
- **Actual:** `<verbatim error, status, or wrong outcome — never paraphrased>`

## 3. Forensic Evidence
`<exact command + verbatim output, failing test name, logs, and suspect file:line>`

## 4. Root Cause & Defect Class Sweep (Filled During `systematic-debugging`)
- **One-sentence root cause (symptom patches rejected):** `<mechanism explaining why Actual occurs instead of Expected>`
- **Repo-wide defect class sweep:** `<grep pattern run + sibling file:line locations fixed or ticketed>`

## 5. Scope Envelope
- **Allowed touch paths:** `<exact files/modules>`
- **Out of scope:** `<unrelated refactors or feature additions>`

## 6. Acceptance Criteria (>=3, Observable on Running System)
1. **Reproduction fixed:** Running Step 1–2 now produces `<expected outcome>`.
2. **Control / adjacent path intact:** `<valid neighboring state, role, or input still succeeds>`.
3. **Abuse / class regression pinned:** `<automated test fails with fix reverted and sibling occurrences swept>`.

## 7. DoR & DoD
### DoR (before fix implementation)
- [ ] Deterministic reproduction or forensic proof recorded
- [ ] Not a disposable prototype/spike artifact or unverified scanner false positive

### DoD (on merged commit)
- [ ] Failing regression test committed BEFORE the fix (`<red_sha>`)
- [ ] One-sentence root cause & repo-wide defect class sweep recorded above
- [ ] Full baseline suite + lint + type-check green (`<exact commands>`)
- [ ] Independent review passed & verified on merged commit
