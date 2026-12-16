---
name: Task / Decision
about: Bounded engineering/ops task or architectural decision — every decision ends in a committed artifact
title: "[TASK] "
labels: ["type/task"]
---
<!-- For architectural or policy choices, add label `type/decision` and title `DECISION: <question>`.
     A decision that lives only in chat or ticket comments does not exist. -->
Priority: `<P0 | P1 | P2 | P3>` · Kind: `<task | refactor | decision>` · Owner: `<name>` · Deadline: `<YYYY-MM-DD or none>` · External ref: `<id or none>` · Branch: `<chore|refactor|docs>/<slug>`

## 1. Why Now & Context
`<what this unblocks, which invariant or maintenance risk it addresses, and who is waiting>`

## 2. Options & Trade-Offs (Required for `decision`; `N/A — execution task` Otherwise)
- **Option A (Lean / Direct):** `<summary, concept count, failure modes, cost>`
- **Option B (Alternative):** `<summary, concept count, failure modes, cost>`
- **Selected Option & Rationale:** `<choice + owner sign-off>`

## 3. Verifiable Deliverable & Scope Envelope
- **Concrete artifact(s) proving completion:** `<exact file path, config, ADR, CI gate, or deleted dead code>`
- **Allowed touch paths:** `<exact directories or files>`
- **Out of scope (behavior changes forbidden in pure refactors):** `<explicit exclusions>`

## 4. Acceptance Criteria (>=2, Verifiable)
1. `<observable command, check, or committed artifact proving the deliverable works>`
2. `<for refactors: existing test suite green-before and green-after with zero behavior drift; for decisions: downstream tickets updated>`

## 5. DoR & DoD
- **DoR:** [ ] Goal, scope allowlist, and `>=2` ACs defined · [ ] Baseline suite green before starting refactor
- **DoD:** [ ] Artifact committed on typed branch · [ ] Verification commands green (`<exact commands>`) · [ ] Independent review passed & verified post-merge
