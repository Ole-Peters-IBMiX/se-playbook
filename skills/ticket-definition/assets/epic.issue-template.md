---
name: Epic
about: Outcome-driven initiative decomposed into independently shippable, verifiable feature slices
title: "[EPIC] "
labels: ["type/epic"]
---
<!-- Business promise + slice map live here; detailed invariants and ACs live in each linked slice ticket. -->
Milestone: `<M# or target window>` · Default Track: `<lean | full>` · Criticality: `<standard | critical>` · External epic: `<link/id or none>`

> **Stakeholder Summary (2–3 non-technical sentences, local language allowed):** `<what is promised and what users/stakeholders can visibly do afterward>`

## 1. Core Promise (One Sentence, Solution-Free)
`<what becomes true for users or operations once every slice below is done>`

## 2. Architecture & Domain Guardrails
- **Source spec & design record:** `<path/link to requirements-spec and design-record>`
- **Cross-cutting invariants (permissions, states, migrations):** `<non-negotiable rules shared by all slices>`

## 3. Shippable Slices
| Slice Ticket | Title | Track / Criticality | Blocked By | Status (`draft` / `ready` / `in progress` / `review` / `done`) |
|---|---|---|---|---|
| `<#id>` | `<slice title>` | `<lean | full>` | `<none or #id>` | `<status>` |

## 4. Epic-Level Acceptance (1–3 End-to-End Outcomes)
- [ ] `<end-to-end workflow verified on running target environment once all slices land>`

## 5. Explicitly EXCLUDED (Prevent Scope Creep)
- `<capability stakeholders often assume is included, but is deliberately out of scope for this epic>`

## 6. Open Decisions & Upstream Risks
- `<DECISION ticket #id — owner — deadline (decisions never live only in chat)>`
