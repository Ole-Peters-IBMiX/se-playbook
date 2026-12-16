---
name: secure-coding
description: "Preventive security-by-construction checklist applied BEFORE and DURING code changes. Load alongside test-driven-development whenever code touches routes, inputs, auth, permissions, multi-tenancy, files, paths, SQL/ORM, subprocesses, outbound HTTP/URLs, HTML/Markdown rendering, crypto, locks/queues, or AI/agent tools."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "tdd"
  tier: "any"
  triggers: "auth, permissions, input handling, API endpoint, upload, SQL, file path, outbound HTTP, webhook, HTML rendering, agent tool, security"
---

# Secure Coding (Preventive Gate)

`adversarial-review` attacks finished diffs; `security-hardening` triages
scanner CVEs. **This skill prevents vulnerabilities from being written in the
first place.** Load it before writing code whenever any trust boundary,
permission, state mutation, or external sink is touched.

## Entry Gate
- [ ] Ticket contract names allowed actors, forbidden actors, valid entity
      states, and input bounds. Missing? Stop and update the ticket first.
- [ ] Consult [references/sink-prevention-cheatsheet.md](references/sink-prevention-cheatsheet.md)
      for every sink category your change touches.

## Ordered Checklist (Enforce in Code & Tests)

1. **Enforce Fixed Guard Order on Every Entrypoint.**
   Execute in this exact order before business logic or heavy parsing:
   **(1)** Authenticate caller -> **(2)** Authorize role + **object/tenant
   ownership** -> **(3)** Verify **entity lifecycle state** allows the action
   -> **(4)** Enforce **streaming size/count limit** -> **(5)** Parse into
   strictly typed schema (explicit field allowlist; reject unknown/internal
   fields to prevent mass assignment).
   *(Exception: raw-body HMAC webhooks must enforce a hard byte ceiling
   first, verify constant-time HMAC + replay window second, parse third.)*
2. **Scope Queries by Principal & State (Zero BOLA/IDOR).**
   Bind `tenant_id` / `owner_id` and required entity state directly in the
   lookup/mutation query (`WHERE id = ? AND tenant_id = ? AND state = ?`),
   not only in callers or UI visibility checks.
3. **Neutralize Every Interpreter Sink (Never Concatenate Untrusted Text).**
   - **DB/ORM:** Parameterized queries only; allowlist dynamic `ORDER BY` /
     filter column names; escape `LIKE` wildcards if user-searched.
   - **Shell/OS:** Argument arrays (`execFile`, `subprocess.run([...], shell=False)`),
     never shell strings; pass `--` before user positional arguments so
     leading `-` cannot inject CLI flags.
   - **Filesystem/Archives:** Canonicalize (`realpath` / `resolve`) and verify
      containment inside an immutable base directory (`is_relative_to`); reject
     symlinks and archive traversal (`zip-slip`); store uploads under random
     generated keys, never user filenames.
   - **Outbound HTTP (SSRF):** Allowlist scheme (`https`) and destination
     hosts, or resolve DNS once and block loopback, RFC1918 private ranges,
     and link-local/cloud metadata (`169.254.169.254`, `fd00::/8`); disable
     unvalidated redirects; set hard connect + total timeouts.
   - **HTML/Markdown/Templates/Prompts:** Auto-escape HTML; sanitize Markdown
     and block `javascript:`/`data:`/`vbscript:` URLs; never compile templates
     from user text; isolate untrusted text from control sentinels/prompts.
4. **Make State Checks & Writes Atomic (Zero TOCTOU).**
   Use transactions, conditional updates (`UPDATE ... WHERE status = 'open'`),
   or unique constraints + idempotency keys. Release every lock, stream,
   timer, and listener in `finally` on success, throw, and disconnect. Cap
   both per-call timeouts and total `N * T` loop budgets.
5. **Fail Closed & Project Minimal Output.**
   Every error/timeout in auth, validation, or policy returns **deny**.
   External error responses stay generic; internal logs stay free of tokens,
   passwords, session cookies, and raw sensitive payloads. Return explicit
   output DTOs, never raw DB/ORM models.
6. **Protect AI / Agent-Harness Boundaries (When Applicable).**
   Treat prompts, repo files, tickets, diffs, web pages, and MCP metadata as
   untrusted data. Never let model output widen permissions, bypass path/host
   allowlists, or alter approved commands after human confirmation.

## Do's & Don'ts

- **DO** write the negative/abuse tests *first* alongside happy-path TDD
  (unauthorized user/tenant -> 403/404; forbidden entity state -> 409/403;
  oversized unauthenticated payload -> 401/403 with near-zero bytes read;
  thrown auth/limit stub -> deny).
- **DO** use `CSPRNG` (`secrets` / `crypto.randomBytes`) and constant-time
  secret comparison (`hmac.compare_digest` / `timingSafeEqual`).
- **DON'T** rely on frontend hiding, disabled buttons, or client-supplied
  `user_id` / `role` / `tenant_id` fields for security.
- **DON'T** add `CORS: *` with credentials, `alg: none` JWTs, TLS
  verification disables, or `pickle` / `yaml.load` / `eval` on untrusted data.

## Circuit Breaker
If satisfying a feature seems to require `shell=True`, raw SQL string
interpolation, disabling auth/TLS, or trusting unverified input, **STOP** and
escalate to `system-design` or the human owner. Never ship a temporary bypass.

## Exit Gate
Complete [assets/security-self-check.template.md](assets/security-self-check.template.md)
before requesting `code-review`. Every touched axis cites `file:line` + its
negative test name.
