---
name: db-migration
description: "Design, isolate, test, and roll out database schema changes and data backfills safely — enforcing expand-contract backward compatibility, tested rollback/recovery, representative data sizing, lock-duration gates, and journal ordering."
compatibility: "Git repository; relational or document database migrations"
metadata:
  stage: "deploy"
  tier: "reasoning"
  triggers: "schema change, database migration, ALTER TABLE, new table, column rename, data backfill, index creation"
---

# DB Migration (Safe Live-State Evolution)

**Core rule: a migration mutates live production data and is marked `critical`
by default.** Isolate every migration from feature application diffs so app
and schema can roll back independently. Fill out
[assets/migration-plan.template.md](assets/migration-plan.template.md).

## Ordered Checklist

1. **Enforce Expand-Contract Backward Compatibility.**
   - **Expand PR:** add nullable columns, new tables, or concurrent indexes
     first so the **currently running app version** keeps working unchanged.
   - **App PR:** deploy readers/writers using the new schema.
   - **Contract PR (separate, last):** drop/rename old columns or tighten
     constraints only after zero running app versions reference the old shape,
     quoting affected row counts in the PR.
2. **Check Parallel-Branch Migration Ordering.**
   - Where the migration runner applies only entries newer than the latest
     applied timestamp/sequence, inspect all open migration branches: a lower
     timestamp merged second can be **silently skipped**. State required merge
     order and enforce monotonic journal checks in CI.
3. **Prove Reversibility & Representative Data Scale.**
   - Write automated tests proving: **(a)** up-migration + old-reader
     compatibility, and **(b)** down-migration (or document why reversal is
     physically impossible + exact PITR/backup recovery procedure).
   - Test against representative row counts / sanitized data shapes (never
     empty tables alone). For backfills, state total rows, batch size, sleep/rate
     throttling, idempotency on restart, and estimated runtime.
4. **Gate Table Locks & Availability.**
   - State exact lock level acquired (`ACCESS EXCLUSIVE`, online/concurrent
     index, lock_timeout) and expected duration against availability SLOs.
     *"Correct schema that takes production down"* is a failed migration.
5. **Deploy Migration Before Dependent App & Spot-Check Data.**
   - Run expand migration -> verify schema & data spot-check -> deploy app.

## Exit Gate
Isolated migration PR; old-reader compatibility + down/recovery proven; lock &
backfill numbers documented in [assets/migration-plan.template.md](assets/migration-plan.template.md);
second reviewer (human of record) approved.
