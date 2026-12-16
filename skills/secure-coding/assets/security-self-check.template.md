# Security Self-Check Receipt — <Ticket ID>

Every item requires `file:line` + test reference, or `N/A — <structural reason>`.

- [ ] **1. Guard Order & Input Bounds:** AuthN -> Object/Tenant AuthZ -> State
      Check -> Streaming Size Limit -> Strict Schema Parse
  - Enforced at: `<file:line>`
  - Unauthenticated/unauthorized oversized probe test: `<test_file::test_name>`
- [ ] **2. Object/Tenant Ownership (BOLA) & Forbidden Entity States:**
  - Enforced at: `<file:line>`
  - Cross-user / cross-tenant / forbidden-state test: `<test_file::test_name>`
- [ ] **3. Input Allowlist & Output Projection (No Mass Assignment / Leak):**
  - Input schema: `<file:line>` | Output DTO: `<file:line>`
- [ ] **4. Sinks Touched (SQL / Shell / Path / SSRF / HTML / Prompt):**
  - Sinks & parameterization/validation: `<sink -> file:line or N/A — no sink>`
  - Hostile-input test: `<test_file::test_name or N/A — reason>`
- [ ] **5. Concurrency, Resource Release & Timeouts:**
  - Atomic write / lock / `finally` cleanup / `N*T` cap: `<file:line>`
  - Concurrent / timeout / disconnect test: `<test_file::test_name or N/A — pure stateless>`
- [ ] **6. Fail-Closed & Secret/Log Hygiene:**
  - Catch/timeout deny check: `<file:line>` | Stubbed-to-throw test: `<test_file::test_name>`
  - Verified zero secrets/tokens/raw PII logged at: `<file:line>`
