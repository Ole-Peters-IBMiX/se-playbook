---
name: spike
description: "Run a time-boxed, disposable experiment to answer sharp technical unknowns that reading docs or code cannot resolve. Produces an evidence-backed verdict without shipping throwaway code."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "requirements"
  tier: "any"
  triggers: "feasibility question, does X work, compare approaches A vs B, unknown latency or API behavior, spike"
---

# Spike — Buy Information, Not Code

**Entry condition:** A concrete technical unknown blocks a requirement or
design decision, **and** reading documentation or existing code cannot answer
it. Never run a spike for validated ideas (use `system-design` + `writing-plans`)
or questions answerable by grep/docs.

## Ordered Checklist

1. **Formulate 2–5 Falsifiable Questions + Time-Box.**
   - Write each question as a Given/When/Then threshold (*"Given 10k rows, when
     queried via index X, does p95 stay <200ms?"*). *"Does X work?"* is banned.
   - Set a hard time/turn cap before writing any experiment.
2. **Exhaust Read-Only Research First.**
   - Check codebase, lockfiles, official docs, and existing tests. Stop early
     if answered without building.
3. **Build the Smallest Disposable Probe in Scratch Space.**
   - Work in a gitignored `.scratch/` directory or throwaway spike branch that
     is **never merged**. Skip polish and architecture ceremonies; isolate only
     the variable under test with a valid control baseline.
4. **Record Verdict + Clean Up.**
   - Answer each question with verbatim command/benchmark output: **Proven**,
     **Falsified**, or **Still Unknown (why)**.
   - Delete scratch artifacts so throwaway code never becomes a silent
     dependency, and translate findings into `requirements-engineering` or
     `ticket-definition`.

## Do's & Don'ts
- **DO** include a passing control measurement so the experiment's numbers are
  trustworthy.
- **DON'T** turn spike code into the production PR ("we already built most of
  it") — production code starts fresh via TDD.
- **DON'T** file release bug tickets against throwaway spike code; file
  feature/design follow-up tasks instead.

## Exit Gate
Spike report recorded in the ticket/decision artifact containing: the 2–5
questions, exact setup + commands run, verbatim measurements, recommendation
(`proceed` / `change approach` / `abandon`), and confirmation that scratch
files are removed.
