---
name: deployment
description: "Promote merged, pinned artifacts monotonically through staging to production — enforcing config-vs-code separation, migration ordering, rollback readiness, and post-deploy verification."
compatibility: "Git repository; any deployment target"
metadata:
  stage: "deploy"
  tier: "economy"
  triggers: "deploy, rollout, environment promotion, staging to production, post-deploy check"
---

# Deployment (Artifact Promotion & Verification)

Merging is not shipping. Deployment is an explicitly owned gate with a named
human decision-maker.

## Ordered Checklist

1. **Confirm One-Way Environment Promotion & Pinned Artifact.**
   - Flow strictly: `integration -> staging -> production` (zero environment
     skips).
   - Deploy an **immutable artifact ID** (image SHA256 digest or signed build
     tag traceable to the merge commit), never `:latest`.
2. **Verify Config Parity & Migration Sequence.**
   - Environment differences (URLs, flags, credentials) come strictly from
     deploy-time config/secret stores. Needing a code edit for another
     environment indicates a boot-wiring defect.
   - Run backward-compatible expand migrations **before** deploying the app
     (`skills/db-migration`). Verify migration journal timestamps across open
     branches so out-of-order timestamps are never silently skipped.
3. **Write the One-Line Rollback Command Before Executing.**
   - Record the exact previous artifact digest/tag and confirm schema
     compatibility allows rolling back the app without rolling back data.
4. **Execute & Verify Live Behavior Immediately.**
   - Confirm deployed artifact ID/version endpoint, health checks, key
     acceptance criteria on the live environment, and error/alert dashboards.
   - If deploy build/pipeline fails, separate code vs. platform failure via
     `skills/ci-gates` — never bypass a registry or security policy to ship.

## Exit Gate
Pinned artifact live; version + health + live smoke checks recorded verbatim;
monitoring active (`skills/incident-response`).
