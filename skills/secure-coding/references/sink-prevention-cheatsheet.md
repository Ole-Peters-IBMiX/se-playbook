# Sink & Boundary Prevention Cheatsheet

Consult the sections matching your change before writing production code.

## 1. Authentication, BOLA/IDOR & Lifecycle State
- **Trap:** Checking `@authenticated` or role middleware, then running
  `db.get(item_id)` without checking whether the caller owns `item_id` or
  whether `item_id` is in an editable state (e.g. `classic`, `archived`,
  `closed`).
- **Fix:** Pass authenticated principal context into the data query/guard and
  assert `(owner/tenant match) AND (state in allowed_states)` atomically.
- **Required test:** User A requests/mutates User B's ID and Tenant B's ID
  -> `403` or `404` (consistent per route policy so IDs are not leaked);
  authorized user mutates entity in forbidden state -> rejected with zero
  state change.

## 2. Mass Assignment & Over-Sharing
- **Trap:** `Model(**request.json)` or `Object.assign(entity, req.body)` lets
  callers set `is_admin`, `tenant_id`, `approved_at`, or `balance`; returning
  `entity` directly leaks password hashes, internal notes, or PII.
- **Fix:** Explicit input schema with `extra = forbid` / strict field list;
  explicit output serializer/DTO listing only public fields.

## 3. SQL, NoSQL & Filter Injection
- **Trap:** Parameterizing `WHERE` values while interpolating `sort_by`,
  `direction`, table names, or JSON path keys from query strings.
- **Fix:** Map user sort/filter keys through a static dictionary allowlist
  (`ALLOWED_SORTS = {"created_at": Column.created_at}`); reject unknown keys.

## 4. OS Command & Argument Injection
- **Trap:** Avoided `shell=True`, but ran `git diff <user_ref>` where
  `<user_ref>` is `--output=/tmp/pwn`.
- **Fix:** Validate against strict regex (`^[a-zA-Z0-9._/-]+$`), forbid
  leading `-`, and place `--` before positional operands.

## 5. Path Traversal, Symlinks & Archive Extraction
- **Trap:** `os.path.join(base, name)` (absolute `name` drops `base` in
  Python!) or `startswith(base)` without trailing separator (`/app/data-evil`
  matches `/app/data`) or following symlinks planted inside `base`.
- **Fix:** `target = Path(base).resolve() / name`; resolve `target` and verify
  `target.resolve().is_relative_to(Path(base).resolve())`; reject symlinks
  when extracting tar/zip entries and enforce total uncompressed byte/entry
  caps (zip-bomb defense).

## 6. SSRF & Outbound Data Exfiltration
- **Trap:** Fetching a user-provided webhook/avatar/import URL directly, or
  checking the hostname once before `fetch` follows a `302` redirect to
  `http://169.254.169.254/latest/meta-data/` or internal services.
- **Fix:** Disable redirects (or re-validate every hop), resolve DNS once in a
  custom dialer/transport, block non-public IP ranges (`127.0.0.0/8`,
  `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1`,
  `fc00::/7`, `fe80::/10`), and audit every outbound payload for unintended
  customer/source data leakage.

## 7. Frontend, Redirects & Cross-Origin Boundaries
- **Trap:** `dangerouslySetInnerHTML` / `v-html` / `innerHTML`, Markdown links
  allowing `[click](javascript:...)`, `redirect_uri` accepting arbitrary
  domains, or cookies without `HttpOnly; Secure; SameSite`.
- **Fix:** Render text as DOM nodes, sanitize rich HTML with strict tag/scheme
  allowlists (`https:`, `mailto:`), validate `return_to` as relative path
  starting with single `/` (not `//evil.example`), enforce CSRF protection on
  cookie-authenticated mutations.

## 8. AI Agent Harnesses, Prompts & Tool Execution
- **Trap:** Interpolating untrusted ticket/file/web text into control delimiters
  that the parser later interprets as system markers, tool approvals, or shell
  commands; approving `"run build"` while executing an unverified script from
  an untrusted workspace.
- **Fix:** Strip/escape sentinel markers in untrusted input and verify emitted
  markers against per-turn server-minted random nonces; bind approvals to
  immutable command + cwd + SHA-256 digest; scrub host credentials from child
  processes that run untrusted repo code.
