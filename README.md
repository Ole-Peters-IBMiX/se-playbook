# se-playbook

**A stack-agnostic software engineering playbook for humans and AI agents — from first idea to production operations.**

Built to the open [Agent Skills (`agentskills.io`)](https://agentskills.io) standard, `se-playbook` turns senior engineering judgment into **25 self-contained, checklisted skills** with deterministic exit gates and verifiable receipts.

For bounded local changes, try [SE Playbook Compact](compact/README.md), an opt-in, single-skill pilot. It installs separately and does not replace the lifecycle or your project's gates.

---

## Why `se-playbook`?

AI coding agents generate code quickly, yet without explicit guardrails they optimize for the happy path: inventing unstated requirements, over-complicating simple problems, skipping negative tests, or introducing textbook security flaws. Conversely, rigid enterprise checklists suffocate small prototypes and quick tools.

`se-playbook` solves both problems in one coherent system:

- **Right-sized ceremony:** Calibrates every task upfront (`prototype`, `lean`, or `full`) so a throwaway clickdummy stays lightweight while production systems get full rigor.
- **What humans leave unsaid:** Expands tacit domain exclusions, state transitions, bounds, concurrency, and abuse cases *before* code is written.
- **Simplicity & security by construction:** Models data, state machines, and trust boundaries upfront rather than refactoring spaghetti or patching exploits later.
- **Support for different model budgets:** Checklists, anti-spin limits, and receipt checks make handoffs explicit. The model tiers (`reasoning` vs. `economy`) are routing guidance; selection depends on the runner.

---

## Lifecycle & Proportional Rigor

For full lifecycle orchestration, start with [`se-cycle`](skills/se-cycle/SKILL.md), which acts as pragmatic consultant, solution architect, and full-stack lead:

```text
Phase 0: Calibrate Track (prototype | lean | full) & Align Scope
   │
   ▼
Requirements ──► Ticket ──► Branch ──► Design ──► Plan ──► TDD + Secure Coding
   ▲                                      ▲                         │
   │          Level-3 Backport            │    Level-2 Backport     ▼
   └──────── (Concept Conflict) ──────────┴─── (Design Dead-End) ◄─ Review + Adversarial
                                                                    │
                                                                    ▼
                                                Operate ◄── Deploy ◄── Merge & CI ◄── QA
```

| Track | Target Horizon | Workflow |
|---|---|---|
| **`prototype`** | Clickdummy, UX mock, feasibility PoC | 5-line scope, rapid isolated build, live smoke check, universal safety floor. *Hard promotion gate before any production use.* |
| **`lean`** | Bounded feature, standalone tool, focused bugfix | Single compact [lean contract](skills/ticket-definition/assets/lean-contract.template.md), TDD (`red → green`), boundary security checks, one independent review, live QA. |
| **`full`** | Multi-tenant, auth, regulated data, shared APIs, DB migrations | Full 11-stage pipeline with dedicated receipts, independent + adversarial review, repo-wide defect class sweep, merge-result CI, and rollback verification. |

> **Universal Safety Floor (all tracks):** Zero hardcoded secrets, safe command/SQL/path sinks, strict boundary guard order (`AuthN → Object/State AuthZ → Size Limit → Parse`), and untrusted inputs never treated as instructions.

---

## Quick Start

### 1. Use as Standalone Agent Skills (`.agents/skills/`)
Copy or symlink individual skills (or the entire `skills/` directory) into any `agentskills.io`-compatible agent environment:

```bash
mkdir -p .agents/skills
cp -R /path/to/se-playbook/skills/* .agents/skills/
```

### 2. Run Full Lifecycle Orchestration
Point your agent or harness at [`AGENTS.md`](AGENTS.md) and [`playbook.yaml`](playbook.yaml), then invoke [`se-cycle`](skills/se-cycle/SKILL.md) on any feature, bugfix, or greenfield idea. The agent will align on scope and track (**Sync Point 1**), execute autonomously through implementation, security, review, and QA, and return a verified deliverable (**Sync Point 2**).

### 3. Bootstrap `.github/` Issue & PR Templates *(Optional)*
Drop the ready-made work-contract templates into any target repository:

```bash
mkdir -p .github/ISSUE_TEMPLATE
cp /path/to/se-playbook/skills/ticket-definition/assets/*.issue-template.md .github/ISSUE_TEMPLATE/
cp /path/to/se-playbook/skills/issue-triage/assets/issue-config.template.yml .github/ISSUE_TEMPLATE/config.yml
cp /path/to/se-playbook/skills/mr-delivery/assets/pull-request.template.md .github/PULL_REQUEST_TEMPLATE.md
```

---

## Skill Catalog (25 Skills)

### Orchestration, Discovery & Work Contracts
| Skill | Tier | Purpose |
|---|---|---|
| [`se-cycle`](skills/se-cycle/SKILL.md) | `any` | Master consultant & pipeline orchestrator — track calibration, autonomous execution, upstream backports |
| [`requirements-engineering`](skills/requirements-engineering/SKILL.md) | `reasoning` | De-bias stakeholder requests, verify codebase reality, expand 10 implicit scope dimensions & abuse cases |
| [`spike`](skills/spike/SKILL.md) | `any` | Time-boxed, disposable experiments to falsify technical unknowns before committing to architecture |
| [`ticket-definition`](skills/ticket-definition/SKILL.md) | `reasoning` | Binding work contracts (`feature`, `bug`, `task/decision`, `epic`, `lean`) with DoR, DoD, invariants & `>=3` ACs |
| [`issue-triage`](skills/issue-triage/SKILL.md) | `economy` | Security-first routing, root-cause deduplication, and noise filtering before work enters the backlog |

### Architecture, Planning & Branch Hygiene
| Skill | Tier | Purpose |
|---|---|---|
| [`git-branching`](skills/git-branching/SKILL.md) | `economy` | Typed branches from live targets, human-owner authorship, diff purity, and TDD commit order |
| [`system-design`](skills/system-design/SKILL.md) | `reasoning` | Upfront simplicity: data & state enums first, pure core / imperative shell, Design-It-Twice tournament |
| [`writing-plans`](skills/writing-plans/SKILL.md) | `reasoning` | Decompose multi-step changes into zero-guesswork, single-commit tasks with exact paths and test commands |

### Implementation, Preventive Security & Refactoring
| Skill | Tier | Purpose |
|---|---|---|
| [`test-driven-development`](skills/test-driven-development/SKILL.md) | `any` | Red-before-green discipline, boundary guard proofs, and mutation verification |
| [`secure-coding`](skills/secure-coding/SKILL.md) | `any` | Preventive defenses against BOLA/IDOR, forbidden states, SSRF, traversal, injection, and confused-deputy tool abuse |
| [`refactoring`](skills/refactoring/SKILL.md) | `economy` | Behavior-preserving cleanup, static-analysis fixes, and coverage hardening proven green-before/green-after |
| [`complexity-reduction`](skills/complexity-reduction/SKILL.md) | `reasoning` | Untangle coupled legacy modules into deep, simple boundaries and harden them for production |
| [`systematic-debugging`](skills/systematic-debugging/SKILL.md) | `reasoning` | Reproduce, isolate, state a 1-sentence root cause, fix at the source, and sweep the defect class repo-wide |

### Review, QA & Verification Gates
| Skill | Tier | Purpose |
|---|---|---|
| [`code-review`](skills/code-review/SKILL.md) | `reasoning` | Fresh-context review (`reviewer != author`), guard-break probes, stacked-MR checks, convergence rounds |
| [`adversarial-review`](skills/adversarial-review/SKILL.md) | `reasoning` | Attacker's-perspective audit across input order, auth/races, outbound calls, parsers, and agent harnesses |
| [`qa-acceptance`](skills/qa-acceptance/SKILL.md) | `any` | Verify every positive and negative acceptance criterion on a running environment with surface evidence |
| [`mr-delivery`](skills/mr-delivery/SKILL.md) | `economy` | Evidence-backed PR descriptions (`file:line` claims), shared-consumer accounting, converged review ledgers |
| [`ci-gates`](skills/ci-gates/SKILL.md) | `economy` | Merge-result CI verification, blocking green definitions, and flaky-test quarantine |
| [`security-hardening`](skills/security-hardening/SKILL.md) | `economy` | Ownership-based triage and remediation of CVE, dependency, container, and SAST findings |
| [`secrets-handling`](skills/secrets-handling/SKILL.md) | `any` | Credential hygiene, scanner gates, and 10-minute rotation/revocation response on exposure |
| [`deck-authoring`](skills/deck-authoring/SKILL.md) | `economy` | Turn technical specs, audits, and postmortems into structured, contract-verified slide decks |

### Release, Deployment & Operations
| Skill | Tier | Purpose |
|---|---|---|
| [`release-flow`](skills/release-flow/SKILL.md) | `economy` | Integration-to-release promotion, multi-MR semantic conflict checks, and immutable tagging |
| [`db-migration`](skills/db-migration/SKILL.md) | `reasoning` | Zero-downtime expand-contract schema evolution, batched backfills, lock timeouts, and rollback safety |
| [`deployment`](skills/deployment/SKILL.md) | `economy` | Immutable artifact promotion, configuration parity, live post-deploy checks, and verified rollback |
| [`incident-response`](skills/incident-response/SKILL.md) | `any` | Baseline alerting, rollback-first mitigation, blameless postmortems, and gate-hardening feedback |

---

## Core Mechanisms

1. **Evidence Receipts (`assets/*.template.md`):** Claims like *"checked"* or *"tests pass"* need concrete evidence. [`scripts/verify-checklist.mjs`](scripts/verify-checklist.mjs) catches unfilled placeholders, unchecked items, and bare `N/A` entries. With `--repo`, it also checks that recognized `file:line` citations exist and are in range. It cannot prove a test ran or the citation supports the claim.
2. **Cognitive Model Tiering (`playbook.yaml`):** Labels ambiguity-heavy stages such as architecture and debugging `reasoning`, and bounded work such as searches and delivery checks `economy`. The file does not select or launch models by itself.
3. **Anti-Spin Circuit Breakers:** Agents never repeat a failing edit, build, or review approach more than **2 times**. On the second failure, coding stops and routes to [`systematic-debugging`](skills/systematic-debugging/SKILL.md) or backports upstream to [`system-design`](skills/system-design/SKILL.md) / [`requirements-engineering`](skills/requirements-engineering/SKILL.md).

---

## Repository Layout

```text
se-playbook/
├── AGENTS.md                  # Binding router, trigger precedence & hard rules for agents
├── playbook.yaml              # Machine-readable lifecycle, rigour tracks, model tiers & triggers
├── skills/
│   └── <skill-name>/
│       ├── SKILL.md           # Concise (<250 lines) checklist, gates & circuit breakers
│       ├── assets/            # Proof-carrying receipts & drop-in issue/PR templates
│       └── references/        # On-demand deep dives loaded progressively when needed
└── scripts/
    ├── lint-repo.mjs          # Zero-dependency agentskills.io, sync & secret validator
    └── verify-checklist.mjs   # Deterministic verifier for completed stage receipts
```

---

## Validation & Contributing

All skills are strictly product-neutral, English-language, and free of hostnames, project identifiers, or credentials. Before opening a PR or pushing changes to this playbook, run both zero-dependency validators (Node.js `>=18`):

```bash
# 1. Validate agentskills.io frontmatter, <=250-line budgets, relative links, index sync & secrets
node scripts/lint-repo.mjs

# 2. Run the receipt-verifier self-test suite
node scripts/verify-checklist.mjs --selftest

# Validate a filled receipt against a target codebase during agent execution:
node scripts/verify-checklist.mjs path/to/filled-receipt.md --repo path/to/target-repo
```

---

## License

Licensed under the [Apache License 2.0](LICENSE).
