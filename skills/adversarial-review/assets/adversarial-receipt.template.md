# Adversarial Review Receipt — <MR / Ticket ID>

- **Reviewed commit SHA:** `<sha>`
- **Reviewer identity (independent of author):** `<name | model + owner>`
- **Overall adversarial verdict:** `<PASS | FAIL (Blockers/Majors/NOT-RUN present)>`

## Fixed Sequence Answers (`YES` / `NO` / `N-A — reason` + `file:line` + how verified)

### A. Order of Checks & Object/State Authority
- **A1 (Body read before AuthN/AuthZ?):** `<NO/YES/N-A — file:line — proof>`
- **A2 (Size middleware before handler AuthZ?):** `<NO/YES/N-A — file:line — proof>`
- **A3 (Streaming count vs buffering helper?):** `<YES/NO/N-A — file:line — proof>`
- **A4 (Unauth oversized body -> 401/403 + ~0 bytes read test?):** `<YES/NO/N-A — test + red proof>`
- **A5 (Cross-user, cross-tenant & forbidden-state test?):** `<YES/NO/N-A — test + red proof>`
- **A6 (Raw-body HMAC pre-ceiling + doc?):** `<YES/NO/N-A — file:line — proof>`

### B. Races, TOCTOU & Idempotency
- **B1 (Atomic check+act without await gap?):** `<YES/NO/N-A — file:line — proof>`
- **B2 (Parallel double-request test -> 1 effect?):** `<YES/NO/N-A — test + red proof>`
- **B3 (Multi-instance/tab memory limit stated?):** `<YES/NO/N-A — file:line — proof>`
- **B4 (Retry idempotency?):** `<YES/NO/N-A — file:line — proof>`

### C. Resource Lifetimes, Timeouts & Loop Budgets
- **C1 (Release on success/throw/slow/disconnect?):** `<YES/NO/N-A — file:line — proof>`
- **C2 (Bounded queues/buffers?):** `<YES/NO/N-A — file:line — proof>`
- **C3 (Explicit external timeouts + hanging stub test?):** `<YES/NO/N-A — file:line + test>`
- **C3b (`N` cap + total deadline on slow loops?):** `<YES/NO/N-A — file:line + test>`
- **C4 (Never-reading / disconnecting client lock test?):** `<YES/NO/N-A — test>`
- **C5 (Zero expensive work before cheap auth/reject?):** `<YES/NO/N-A — file:line>`

### D. Outbound Exfiltration & SSRF
- **D1–D4 (Foreign calls, payload stubs, allowlist audit, DNS/IP/sandbox isolation):** `<answers + file:line + tests>`

### E. Text Later Parsed as Structure & Sinks
- **E1–E3 (HTML/Markdown/SQL/CLI/Path/Template/Sentinel/Prompt neutralization + hostile test):** `<answers + file:line + tests>`

### F. Failure Behavior & State Events
- **F1–F4 (Catch->deny test, zero dropped state events, human-wait timeout, non-blocking error path):** `<answers + file:line + tests>`

### G. Mass Assignment, Projections & Confused Deputy
- **G1 (Strict input allowlist + explicit output DTO + zero secret logs?):** `<YES/NO/N-A — file:line>`
- **G2 (Untrusted context isolated + human approval bound to exact target?):** `<YES/NO/N-A — file:line>`

## Findings, Sibling Class Sweep & Human Escalations
- **Findings:** `<list severity + file:line + exploit scenario, or None>`
- **Sibling grep sweep:** `<pattern grepped -> hits fixed/ticketed>`
- **Checks NOT-RUN (counts as FAIL until resolved):** `<None or explicit list>`
