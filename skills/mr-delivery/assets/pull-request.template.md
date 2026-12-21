<!-- Copy to `.github/PULL_REQUEST_TEMPLATE.md` in target repositories.
     Every safety/behavior claim must cite `file:line`; paste verbatim command output ("passed" alone is invalid). -->

## Ticket & Track
- **Ticket:** `<#id / external-ref>` · **Track:** `<lean | full>` · **Criticality:** `<standard | critical>`
- **Red-first test commit SHA:** `<sha or N/A — pure refactor proven green-before/after>`

> **Stakeholder / Audit Summary (optional, 1 non-technical sentence, local language allowed):** `<observable user or compliance impact>`

## What & Why
`<2–4 sentences: root problem/cause and what this change does>`

## Changes & Enforced Controls
- **Touched files (`path — 1-line purpose`):**
  - `<path — purpose>`
- **Enforced guards & invariants (`claim -> file:line`):** `<e.g. AuthN -> Tenant AuthZ -> Size cap -> Parse at src/api.ts:42 | N/A — reason>`
- **Shared-format / schema consumers:** `<every consumer path updated or pinned by test | N/A — no shared contract touched>`
- **Defect class sweep:** `<grep pattern + sibling paths checked | N/A — new isolated capability>`

## Verification (Verbatim Output, Zero Hedged Claims)
- **Tests:** `<exact command>` -> `<X passed, 0 failed>`
- **Lint & type-check:** `<exact command>` -> `<exit 0>`
- **Live runtime / UI check:** `<exact flow exercised + observed outcome>`
- **QA gate:** `<PASS, BLOCKED with next action, or WAIVER ACCEPTED>` — `<QA receipt and project approval reference if waived>`

## Agent-Work Disclosure
`<which parts were authored or pre-reviewed by AI agents vs. humans; if none: "none — human-authored">`

## SE & Security Checklist
- [ ] Typed branch cut from current live target; diff contains zero unrelated drive-by edits
- [ ] Failing test committed first (or green-before/green-after proven for refactors)
- [ ] QA gate is `PASS` on the declared target or `WAIVER ACCEPTED` with the project's approval reference
- [ ] No secrets, private keys, or internal hostnames/PII in the diff (`skills/secrets-handling`)
- [ ] Documentation updated alongside behavior changes

## Merge Gate (Human Reviewer of Record)
- [ ] Converged agent review ledger posted (if agent pre-rounds ran)
- [ ] Independent review approved (`reviewer != author`)
- [ ] Second human / `adversarial-review` sign-off completed (mandatory when `critical` or touching trust boundaries)
- [ ] ACs re-verified on the merged target commit before ticket closes

## Out of Scope
- `<what this PR deliberately does NOT change, with follow-up ticket if deferred>`
