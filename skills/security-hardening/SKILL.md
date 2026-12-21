---
name: security-hardening
description: "Forensically triage and remediate CVE, dependency, container, and SAST scanner findings by real artifact ownership and cheapest-signal-first leverage until zero findings remain untagged."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "verify"
  tier: "economy"
  triggers: "CVE report, dependency scan, container vulnerabilities, SAST findings, compliance triage"
---

# Security Hardening (Scanner & CVE Triage)

**Scope split:** Writing secure application/boundary code uses
`skills/secure-coding`; attacking diffs uses `skills/adversarial-review`;
leaked credentials use `skills/secrets-handling`. **This skill governs
vulnerability/SAST/image scan backlogs.**

## Ordered Checklist

1. **Bucket Every Finding by Real Artifact Ownership.**
   Match scanner output against actual lockfiles, base-image pins, and
   deployed images before editing anything:
   - **App-level dependencies:** fix via package-manager version/override
     floors per major line; regenerate lockfile and grep resolved versions.
   - **OS packages in our built image:** often transitive or upstream
     `will_not_fix` (where version bumps cannot exist). Levers: remove unused
     package, bump base image, or record an owner-signed allowlist entry.
   - **Third-party images we do not build:** bump pinned image digest/tag;
     major-version jumps (`v2 -> v3`) become a separate migration ticket.
   - **Ghost findings (artifacts not in stack):** challenge scanner scope;
     never patch imaginary dependencies.
2. **Execute Fixes in Cheapest-Signal-First Order.**
   1. Rebuild stale image against current lockfile/base (clears drift free).
   2. Apply package override floors + lockfile regeneration.
   3. Bump base-image digest + OS package pins.
   4. Isolate structural swaps (base OS change, sidecar split) into a separate
      design/migration branch — never mix into routine hardening.
3. **Verify Against Baseline Honestly.**
   - Run repo policy/scanner scripts (`exit 0` required).
   - Run the same test suite against the pinned base SHA in a separate,
     disposable checkout. Do not stash, reset, or overwrite pending work.
     Compare the results and report new failures, or
     `zero new failures vs baseline @ <sha>` if none. State what requires a
     deployed staging smoke test.

## Exit Gate
100% of reported findings are accounted for as **fixed** (resolved version
evidence), **structurally removed**, or **allowlisted** (written justification
+ named human owner + expiry). Zero untagged items.
