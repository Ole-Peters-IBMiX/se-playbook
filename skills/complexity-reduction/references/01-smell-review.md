# 01 — Smell Review (the lens)

**When:** understand or review a repo, name what is wrong, propose
boundaries. **Analysis only — no edits.**
**Goal:** reduce "what you must hold in your head" to the smallest set.

## How to run it
1. Read the entry point and the top-level folders. List the *jobs* you
   see, not the files.
2. For each file, ask: which different jobs does it mix?
   (read / convert / validate / persist / respond / decide)
3. For each mixing, propose the boundary that separates them.
   Do not move code yet.
4. Output a ranked list: each item = `smell → principle violated →
   smallest move`.

## The smell catalog (match symptoms, then name the principle)
| Smell you see | Principle to apply |
|---|---|
| 3 near-identical blocks that differ only by name | One rule, declared once (DRY) |
| Same fact derived in two places; two loaders; re-parsing data already extracted | One fact, one place (single source of truth) |
| Status/abort decision repeated across layers | Decide at one boundary; calc ≠ policy |
| Fields/constants/functions nobody consumes; "for the case that"; speculative checks/limits | YAGNI — model follows what is consumed |
| Helper/constant in a far-away or too-general base class | Proximity (cohesion); generalise late, not early |
| Internal helper exposed publicly | Visibility = usage (keep it private) |
| Noun names for actions; vague names; misleading naming | The name is the documentation |
| "Looks like duplication" but behaviour differs on purpose | Don't unify blindly — understand intent first |
| SQL / raw values / secrets in responses or logs | Internal diagnostics ≠ external contract |
| A guard placed far from the effect it protects | Put the guard at the edge where the effect happens |
| Dead files, dev tooling in the shipped artefact, magic values scattered | Hygiene is part of quality |

## Output shape (this trains transfer, copy it)
For each finding give:
- **Problem** (one sentence), **principle** (from `nine-laws.md`),
  **smallest move**, **tests that cover it**.

## Guardrails
- Do not propose "clean architecture" ceremonies that add abstraction
  without a second user.
- Distinguish real duplication from intentional differences before
  suggesting a merge.
- Stop after the analysis; let the human pick which moves to run in
  playbook 02.
