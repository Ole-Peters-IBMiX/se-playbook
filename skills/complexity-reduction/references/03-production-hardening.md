# 03 — Production Hardening ("works locally" → deployable)

**When:** the code works locally and must become safe to deploy. Apply
**after or alongside** 02.
**Goal:** close the gap between "works on my machine" and "safe in
production".

## 1. Error contract (the boundary)
- One error boundary at the entry point (handler / top of request
  pipeline). Everything unexpected is caught there.
- Distinct error categories with **distinct contracts**: a bad
  request/file is *one message*; content problems are a *list of
  findings*; technical faults are *generic*.
- Decide status/abort at this boundary only (400/200/500). Calculation
  layers never decide.
- **Technical faults → log the detail, return a generic message.**
  Never leak SQL, raw values, stack traces, secrets to the caller.
- Do not over-unify categories that behave differently on purpose.

## 2. One source for config & facts
- Centralise runtime settings and constants (region, toggles, lengths)
  in config, not scattered.
- Credentials come from a secret store, never from config values.
- Storage/column facts live in exactly one model definition that
  mirrors the real table; verify it matches with a read-only preflight.

## 3. Guard at the edge of the effect
- Put destructive-action gates (e.g. "persistence enabled") **immediately
  before the write**, not in an upstream prepare step.
- Feature-flag risky paths so a deploy can be inert until proven.

## 4. Observability vs contract
- Log structured, safe signals (what failed at which stage, exception
  **type**), not payloads.
- Keep a clear line: logs are for you; the response is for the user.

## 5. Artefact & build hygiene
- Ship only what runs: exclude dev/local tooling from the image or
  bundle (dockerignore / build exclusions).
- No DDL/grants/TLS-bypass/enabled-persistence without explicit
  approval.
- CI gate = format + types + lint + tests + coverage; green required.

## 6. Prove it before "done"
- A deployed smoke-test path and a preflight that checks schema/type/
  permission without writing.
- Document the contract change and align docs + schema + boundary tests
  together.

## Frontend variant of the same laws
- Artefact = bundle: drop dev-only code/data from the build; verify the
  production build.
- State locality: one source of truth for derived state (selectors/
  store), no duplicated copies.
- Error boundary at the app boundary: safe user-facing messages, detail
  to logging only.
- Env config in one place; secrets never in client bundles.

## Other areas (extend as they come up)
Same structure, one playbook section per area: data pipelines (one
schema source, idempotent writes, guard before the sink), infrastructure
as code (plan-preflight before apply, secrets out of state files).

## Done
- Deploy can be inert (flags/gates), errors are bounded and leak-free,
  config and storage facts have one home, the artefact contains only
  runtime code, and CI proves it.
