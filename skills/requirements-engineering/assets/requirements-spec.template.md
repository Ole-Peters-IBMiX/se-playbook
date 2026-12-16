# Requirements Specification — <Feature / Initiative Name>

## 1. Source, Horizon & Problem Statement
- **Origin (quote + link):** `<exact quote and source ref>`
- **Core problem & desired outcome (why):** `<1–3 sentences, solution-free>`
- **Calibrated rigour track:** `<prototype | lean | full — 1-line justification>`
- **Assumed reversible defaults:** `<autonomous implementation defaults the owner may override>`

## 2. Ubiquitous Glossary
| Term | Exact Definition | Code / Schema Mapping (`file:line` or `new`) |
|---|---|---|
| `<Term>` | `<Single unambiguous meaning>` | `<path:line>` |

## 3. Codebase Reality & Gap Classification
| Capability | Current Reality (`file:line`) | Gap Class (`missing` / `partial` / `divergent` / `undocumented`) | Target Behavior |
|---|---|---|---|
| `<Item>` | `<path:line>` | `<class>` | `<verifiable outcome>` |

## 4. Actor × Entity-State Permission Matrix
| Actor / Role | Ownership / Tenant Rule | Allowed Entity States | Forbidden Entity States (Expected Response) |
|---|---|---|---|
| `<Role A>` | `<own tenant / assigned items>` | `<active>` | `<archived, classic -> 403/409>` |
| `<Role B / Anonymous>` | `<none>` | `<none>` | `<all -> 401/403>` |

## 5. Implicit Completeness & Abuse Cases
- **Bounds & pagination:** `<max payload, max items, empty-state behavior>`
- **Concurrency & idempotency:** `<duplicate request / parallel edit behavior>`
- **UI / UX states (if applicable):** `<loading, empty, validation, forbidden, error>`
- **Downstream consumers affected:** `<list every reader/writer path or N/A — reason>`
- **Abuse & failure cases (observable outcomes):**
  1. Unauthorized / cross-object caller -> `<status + zero side effects>`
  2. Over-limit or malformed input -> `<status before heavy work>`
  3. Duplicate concurrent request -> `<single effect guaranteed by ...>`
  4. Dependency timeout / throw -> `<fail-closed outcome + resource released>`
- **Rollout, roles & monitoring:** `<migrations, IAM/roles, flags, alerts>`

## 6. Explicit Out-of-Scope List
- `<Excluded item 1 — one line>`

## 7. Open Questions / Confirmed Owner Decisions
- [x] `<Decision 1 — confirmed by <owner> on <date>>`
