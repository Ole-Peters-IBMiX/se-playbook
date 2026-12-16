---
name: issue-triage
description: "Convert bug reports, scanner alerts, and field findings into clean, deduplicated issues — protecting security disclosures first, separating real shipped defects from local/spike noise, and enforcing DoR before work begins."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "ticket"
  tier: "economy"
  triggers: "file a bug, triage issues, incoming bug report, deduplicate backlog"
---

# Issue Triage

## Ordered Checklist

1. **Security Defect Check FIRST (Hard Stop).**
   - If the finding is an exploitable vulnerability or leaked credential:
     **STOP.** Open **no** public issue, paste **no** exploit repro or forensic
     payload. Route immediately to the private security channel (and
     `skills/secrets-handling` if a credential leaked). File a sanitized ticket
     only after coordinated remediation/disclosure rules allow.
2. **Classify Reality vs. Noise.**
   - Shipped/integrated defect -> real bug issue.
   - Self-inflicted local config or disposable `spike` finding -> close/cancel
     with written reason; open a clean feature/task ticket if follow-up is
     needed.
   - Scanner auto-created issue -> verify against actual artifacts first
     (`skills/security-hardening`); close false positives with evidence.
   - New capability disguised as a bug -> reclassify as `feature` or `task`.
3. **Deduplicate by Root Mechanism.**
   - Several symptoms sharing one root cause -> **one** canonical issue with
     cross-links from duplicates.
4. **Author Cleanly Using Exact Repo Templates.**
   - Bootstrap repositories without issue templates by copying
     [assets/issue-config.template.yml](assets/issue-config.template.yml)
     (`blank_issues_enabled: false` + private security link) alongside the
     type templates in `skills/ticket-definition`.
   - Follow the repository's issue template field names and order verbatim.
   - Title: `<area>: <observable symptom>` (searchable, symptom-shaped).
   - Body: plain-language **Expected vs. Actual** for outsiders + runnable
     **Repro Steps** + separate **Evidence** block (`file:line`, SHA, output).
   - Use default platform labels unless the repo already defines custom ones.
   - Epics are discussed with the human owner before creation — never
     auto-generated.
5. **Gate Transition to Work.**
   - Park incomplete issues in triage until `skills/ticket-definition` DoR is
     satisfied. Link issues <-> branches <-> MRs bidirectionally and close
     only with the fixing MR + commit link.

## Do's & Don'ts
- **DO** verify that another person can run the reproduction steps cold.
- **DON'T** prescribe an unverified fix inside the bug title or Expected field.
- **DON'T** start coding directly from an untriaged issue lacking DoR and ACs.
