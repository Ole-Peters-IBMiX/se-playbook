# Stakeholder Elicitation Psychology & Implicit Feature Matrix

## Part 1: De-Biasing Human Requirements (Psychological Traps)

Stakeholders know their domain deeply, which paradoxically hides critical
rules from their explanations. Watch for and counter five cognitive patterns:

1. **The XY Problem (Solution Fixation):**
   - *Symptom:* "Add an export-to-CSV button on every row."
   - *Counter-probe:* "What decision or workflow step happens right after that
     file is downloaded?" Often a direct filter, status badge, or batch action
     eliminates the manual workaround altogether.
2. **Tacit Exclusion Blindness ("Everyone Knows That"):**
   - *Symptom:* Requester says "Users can submit feedback on parts" while
     forgetting legacy/archived/classic parts or read-only external roles.
   - *Counter-probe:* Enumerate every role and every entity status currently in
     the codebase (`file:line`) and ask: *"For each row in this table, is the
     action Allowed, Read-Only, or Forbidden?"*
3. **Happy-Path Anchoring:**
   - *Symptom:* Workflow has arrows only moving forward (`created -> approved`).
   - *Counter-probe:* Ask for every arrow: *"Can this be edited after submit?
     Rejected? Re-opened? Timed out if the approver is on leave?"*
4. **Lexical Drift (False Agreement):**
   - *Symptom:* Two people say "notification" — one means an in-app bell badge,
     the other means an immediate email per event.
   - *Counter-probe:* Pin every noun to a concrete example payload and channel.
5. **Scope Optimism ("Everything Is P0"):**
   - *Counter-probe:* Force-split into **MVP (must hold on day 1 for safety &
     core value)** vs. **Deferred Follow-ups (explicit Out of Scope)**.

---

## Part 2: The 10-Point Implicit Feature Completeness Matrix

Whenever a human says *"Build feature X"* or *"Adjust behavior Y"*, walk all
10 rows below. Every row becomes either a concrete requirement or an explicit
`Out of Scope` entry — never an unexamined gap:

| # | Dimension | Questions to Answer Explicitly |
|---|---|---|
| 1 | **Actors & Object Scope** | Which roles may read/write? How is tenant/owner isolation enforced per object ID? Who is explicitly excluded? |
| 2 | **Lifecycle & State Guards** | Which entity states permit this action, and which forbid it (draft, locked, archived, legacy/classic, deleted)? |
| 3 | **Cardinality & Bounds** | What happens at `0` items, `1` item, and `10,000+` items? Max payload size, string length, pagination, sort order? |
| 4 | **Concurrency & Idempotency** | Double-click, page refresh, webhook retry, or two users editing simultaneously — deduplicated, locked, or last-write-wins? |
| 5 | **UI / Interaction States** | *(If user-facing)* Loading skeleton, empty state, validation feedback, 403 forbidden state, network/500 error recovery, keyboard/a11y? |
| 6 | **Notifications & Noise** | Who gets notified, via which channel, under what filter (action-required vs informational), and how are duplicates/storms suppressed? |
| 7 | **Downstream Consumers** | Which existing APIs, exports, emails, analytics, jobs, or UI views consume this data and must stay compatible or update? |
| 8 | **Data Retention & Privacy** | Contains PII/secrets/regulated data? Audit trail needed (`who, what, when`)? Soft-delete vs hard-delete? |
| 9 | **Failure & Degraded Mode** | External service down or slow: timeout value, retry policy, fail-closed behavior, user-safe message? |
| 10 | **Rollout, Config & Ops** | Needs DB migration/backfill? Feature flag or IdP/IAM role setup? Health metric/alert to know it works in production? |
