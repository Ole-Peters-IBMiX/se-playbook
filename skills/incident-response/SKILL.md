---
name: incident-response
description: "Operate deployed software safely and learn from every failure — enforcing pre-close monitoring/alerting baselines, rollback-first incident stabilization, live timelines, blameless postmortems, and structural playbook gate updates."
compatibility: "Git repository; any production or shared service"
metadata:
  stage: "operate"
  tier: "any"
  triggers: "incident, outage, production alert, monitoring baseline, on-call, rollback, postmortem"
---

# Incident Response & Operations

**Core rule: the engineering cycle does not end at deploy.** Unmonitored
behavior is an undetectable outage, and every incident must strengthen the
system and gate that let it through.

## Part 1: Pre-Close Monitoring Baseline (Required Before Closing Any Feature/Fix)
- [ ] **Health / Metrics:** New behavior and error/denial rates are visible on
      dashboards or health endpoints (without logging PII/secrets).
- [ ] **Alerting:** Failure or latency/error breach pages an owner.
- [ ] **Rollback Verified:** The rollback command from `skills/deployment`
      remains valid.

## Part 2: Active Incident Checklist (When It Burns)
1. **Declare Early & Classify by Impact (Uncertain -> Higher Severity).**
   - `SEV-1`: customer-facing outage, security breach, or data corruption/loss.
   - `SEV-2`: degraded functionality with viable workaround.
   - `SEV-3`: minor/internal impact.
2. **Assign Named Human Responder + Communicator.**
   - Agents gather logs, correlate timelines, and draft updates; **a named
     human responder of record** authorizes rollbacks, restores, and prod
     mutations.
3. **Stabilize First, Diagnose Second.**
   - Recent deploy? **Roll back immediately** to the previous pinned artifact
     (or run the documented migration recovery plan). Never live-debug while
     users bleed; run `skills/systematic-debugging` after stabilization.
4. **Maintain a Live Timestamped Log.**
   - Record observations, commands, and decisions as they happen (memory-built
     timelines are low-grade evidence).

## Part 3: Blameless Postmortem & Playbook Feedback Loop (<=5 Working Days for SEV-1/2)
Complete [assets/postmortem.template.md](assets/postmortem.template.md):
- Systemic root cause (process/gate gap, never blaming individuals).
- Every action item has a **ticket + named owner**.
- **Playbook Gate Feedback:** identify *which upstream stage* (`requirements`,
  `system-design`, `secure-coding`, `tdd`, `adversarial-review`, `qa`,
  `db-migration`) missed this defect class and tighten its checklist/template
  slot or validator script (never rely on "be more careful next time").
