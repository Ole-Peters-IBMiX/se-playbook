# Blameless Postmortem — <Incident ID>: <Title>

- **Severity:** `<SEV-1 | SEV-2 | SEV-3>` | **Declared at:** `<ISO timestamp>` | **Resolved at:** `<ISO timestamp>`
- **Human responder of record:** `<name>` | **Communicator:** `<name>`

## 1. Impact
- **Duration:** `<minutes>` | **Users/tenants affected:** `<scope>` | **Data/security impact:** `<exact scope>`

## 2. Live Timeline (UTC — From Contemporaneous Log)
- `<HH:MM>` — `<observation / alert / action / rollback SHA>`

## 3. Systemic Root Cause (One-Sentence Mechanism + Contributing Gaps)
- `<X failed because Y at file:line; escaped detection because Z>`

## 4. Detection & Playbook Gate Feedback
- **What caught it:** `<alert / user report / log>`
- **Which upstream playbook gate should have caught this defect class:** `<stage/skill name + missing check>`

## 5. Ticketed Action Items (Zero Unticketed Prose)
| Action | Type (`code` / `alert` / `playbook-gate`) | Owner | Ticket Link |
|---|---|---|---|
| `<Fix + regression sweep>` | `<code/alert>` | `<owner>` | `<ticket>` |
| `<Tighten template/script in skill X>` | `playbook-gate` | `<owner>` | `<ticket>` |
