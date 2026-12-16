# se-playbook

Shared, stack-agnostic software-engineering playbook: one agreed, end-to-end
way to elicit requirements, design simple architectures, write binding work
contracts, implement securely via TDD, attack-review changes, and ship/operate
production software — for **humans and AI agents** alike.

Formatted strictly to the [Agent Skills (`agentskills.io`)](https://agentskills.io)
specification so individual skills work standalone in `.agents/skills/` across
compatible clients while `AGENTS.md` + `playbook.yaml` orchestrate the full
lifecycle.

## Repository layout

- `skills/<name>/SKILL.md` — concise (<250 lines) imperative checklist, entry
  and exit gates, Do's & Don'ts, and anti-spin circuit breakers. Valid
  `agentskills.io` YAML frontmatter (`name`, `description`, `compatibility`,
  `metadata`).
- `skills/<name>/assets/` — fill-in-the-blank **proof-carrying templates**
  (specs, work contracts, design records, security/TDD/review/QA receipts).
  Every slot requires `file:line`, a test name, verbatim output, or
  `N/A — <reason>` so small models cannot hallucinate compliance.
- `skills/<name>/references/` — on-demand deep material (one directory level
  deep, loaded progressively only when needed).
- `AGENTS.md` — binding entry point and trigger-precedence router for agents.
- `playbook.yaml` — machine-readable stage, trigger, receipt, and **cognitive
  model-tier** (`reasoning` vs. `economy`) map.
- `scripts/lint-repo.mjs` — zero-dependency repository & `agentskills.io`
  validator (frontmatter schema, line budgets, link integrity, stage sync,
  secret scan).
- `scripts/verify-checklist.mjs` — deterministic validator for filled-out
  agent receipts/contracts (blocks unfilled `<...>` slots, unchecked `- [ ]`
  boxes, `TBD`/`NOT-RUN`, and missing cited files).
- `references/` — repository-level research and benchmark reports.

## Ground rules

1. **Right-sized rigour, universal safety floor.** Phase 0 in `skills/se-cycle`
   calibrates every request into `prototype` (clickdummy/PoC), `lean` (bounded
   feature/tool), or `full` (critical/shared-state production) — never building
   a spaceship for a sketch, while keeping secrets/sink safety non-negotiable
   everywhere and blocking raw prototype promotion without full gates.
2. **High-signal consulting & upstream backporting.** Agents decide reversible
   defaults autonomously, ask only architecture- or scope-forking questions,
   drive implementation end-to-end between alignment and delivery, and backport
   downstream design or requirement clashes cleanly back to `system-design` or
   `requirements-engineering`.
3. **Simplicity & security by construction.** Model data/states and trust
   boundaries upfront (`system-design` + `secure-coding`) instead of cleaning
   up sprawling code or exploits after the fact.
4. **Proof-carrying artifacts over claims.** Hard gates (red test first, fixed
   guard order, independent review, running-system QA) produce concrete receipts
   verifiable by `node scripts/verify-checklist.mjs`.
5. **Brain vs. muscle tiering.** Route elicitation, design, contracts, and
   adversarial review to `reasoning` models; route bounded searches, fetches,
   test runs, and well-specified task execution to fast `economy` models.
6. **Product-neutral & secret-free.** Placeholders like `<repo-url>` only —
   never hostnames, project names, personal data, or credentials.

## Usage & validation

1. **Full playbook:** Clone alongside your repo and point your agent/harness at
   `AGENTS.md` (or copy/symlink `skills/*` into `.agents/skills/`).
2. **Bootstrap `.github/` templates in a target repository (optional):**
   - Copy `skills/ticket-definition/assets/*.issue-template.md` + `skills/issue-triage/assets/issue-config.template.yml` into `.github/ISSUE_TEMPLATE/`.
   - Copy `skills/mr-delivery/assets/pull-request.template.md` to `.github/PULL_REQUEST_TEMPLATE.md`.
   - For lightweight `lean`-track work, use `skills/ticket-definition/assets/lean-contract.template.md`.
3. **Validate this playbook before pushing:**
   ```bash
   node scripts/lint-repo.mjs
   node scripts/verify-checklist.mjs --selftest
   ```
4. **Validate a filled stage receipt during agent execution:**
   ```bash
   node scripts/verify-checklist.mjs path/to/receipt.md --repo path/to/project
   ```
