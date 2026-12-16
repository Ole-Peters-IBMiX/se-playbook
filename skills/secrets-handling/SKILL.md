---
name: secrets-handling
description: "Keep credentials out of code, logs, and git history — enforcing pre-commit/CI secret scanning, labeled test fixtures, and the 10-minute leak protocol (rotate first, scope logs/history second, purge third)."
compatibility: "Git repository; language- and stack-agnostic"
metadata:
  stage: "verify"
  tier: "any"
  triggers: "secret in repo, credential in code, leaked token, secret rotation, secret scanner alert"
---

# Secrets Handling (Prevention & 10-Minute Leak Response)

**Core rule: any secret that touched git, CI logs, or chat/tickets is
compromised.** Deleting a line in a follow-up commit fixes nothing.

## Prevention Checklist
1. **Inject From Secret Stores / Environment Only.**
   Keep local overrides in untracked, `.gitignore`d files; commit only obvious
   non-secret placeholders (`<your-key-here>`) in example templates.
2. **Gate Commits & MRs With Automated Scanners.**
   - Secret-shaped strings block at pre-commit and CI (`skills/security-hardening`
     handles CVEs; this skill handles credential literals).
   - Synthetic test credentials must be explicitly labeled in test fixtures;
     scanner exemptions must be line-scoped with a written reason — blanket
     file/repo disables are rejected.
   - Adopting a new token/key format includes adding its regex to the scanner.
3. **Never Log Credentials or Raw Auth Headers.**
   Scrub `Authorization`, cookies, session tokens, and connection URLs before
   error reporting or debug printing.

## Suspected Leak Checklist (First 10 Minutes)
1. **Rotate / Revoke FIRST (Target <= 10 Minutes).**
   - Treat every suspected leak as live; never delay rotation to investigate.
   - Cannot rotate within 10 minutes (missing owner / external provider)?
     **Immediately declare an incident** (`skills/incident-response`).
2. **Establish Full Exposure Scope.**
   - Check git history, forks/clones, CI console logs, pasted terminal blocks,
     and issue comments. Any production credential exposure defaults to a
     declared incident.
3. **Purge History Only AFTER Rotation & Coordination.**
   - Coordinate history rewrite (`git filter-repo` / blob purge) across all
     active clones only after the old secret is dead.
4. **Record Timeline & Root Gate Fix.**
   - Document timeline and add the missed pattern to pre-commit/CI scanning.

## Exit Gate
Zero secret-shaped literals in tracked files or logs; leaked credentials
rotated with provider confirmation; production leaks tracked via
`skills/incident-response`.
