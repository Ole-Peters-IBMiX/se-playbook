# DB Migration Safety Plan — <Ticket / PR ID>

- **Step phase:** `<expand | backfill | contract>` (isolated from feature code: `<yes>`)
- **Journal / timestamp order vs. open branches checked:** `<verified monotonic>`
- **Old-app + new-schema compatibility proof:** `<test_file::test_name>`
- **Rollback / down-path or PITR recovery plan:** `<tested down cmd | exact recovery runbook>`
- **Table row count, lock type & `lock_timeout`:** `<rows, lock mode, expected ms, availability go/no-go>`
- **Backfill batch size, idempotency & runtime estimate:** `<batch N, restart-safe why, est. minutes | N/A>`
- **Post-deploy data spot-check query:** `<read-only verification query>`
