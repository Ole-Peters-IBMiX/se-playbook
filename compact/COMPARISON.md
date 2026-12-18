# Compact and the original playbook

The cleanroom baseline (`d067f72`) was written against the README at `5274af9`. Repository instructions were visible in session context, but no other original source files were opened for the implementation. The source comparison and discussion of the agent-lessons proposal (`56b3c74`) came afterward. The **original** remains the product for teams that need a lifecycle contract; **Compact** is an opt-in entry for bounded local work.

| Decision | Original lifecycle | Compact pilot |
| --- | --- | --- |
| Starting work | `se-cycle` calibrates a track, links a tracker and collaboration guidance, then routes to stage skills. The lean track still asks for a combined contract, independent review, and running-system QA. | One entry: outcome, smallest change, check. The risk notes are loaded when a boundary or serious consequence is in play. No generated tracker for ordinary local work. |
| Evidence | Structured gates are useful when multiple people must make a release decision. The receipt checker catches placeholders and some invalid citations; it cannot establish that the claimed check ran or that the target was correct. | A short handoff cites the observed result and names gaps. The maintenance checker limits the entry size; it does not grade agent behavior or validate user handoffs. |
| Risk and release | Dedicated reviews, acceptance evidence on the declared running artifact, migration and recovery guidance, and human sign-off. Preserve these where required. | A short risk reference guides local work. It calls out bounded parsing when authorization depends on a field in the input; no protected action precedes authorization. Compact cannot grant a waiver or override project rules. |
| Media and resumption | QA already calls for screenshots or video and target version identity. The stage tracker records progress for the lifecycle. | Adds a transcript/stills fallback and a distinction between what was observed and inferred. A small checkpoint preserves uncommitted state and the next diagnostic step without assuming a persistent runner. |

## Disposition of the agent-lessons proposal

The proposal reports lessons from a multi-ticket session. It is useful input, not independent confirmation that each problem generalizes.

- **Adopt now in Compact:** re-read applicable instructions at resume, preserve local edits, isolate any guard mutation in a disposable workspace, state check/environment gaps, and surface confirmed sibling defects without expanding a narrow fix. Route changed handling of untrusted input through the risk notes; don't introduce a universal track label or a mandatory skill-load receipt.
- **Preserve in the original; don't duplicate:** independent review, code-backed claims, guard confirmation, base discipline, and per-criterion QA already exist in the original. Make missing runs visible without turning them into passes.
- **Consider separately for the original:** pin analyst requests to a base revision when delegating; make red commits pass the unrelated quality checks; allow QA drafts to say `NOT-RUN` without advancing the gate; provide optional local QA setup and dependency-policy guidance. These are useful where the corresponding tools and owners exist.
- **Do not generalize from one setup:** don't reuse a pasted secret by default; redact it and arrange rotation through the approved channel. Don't assume an auth bypass or secure file erasure exists. A denied tracker write is not permission to work around it; a proxy, registry or CI rejection needs evidence before assigning ownership. Keep archival cleanup separate from workflow changes.

## Decision after the pilot

Do not replace the current lifecycle. First compare no playbook, Compact, and the original on frozen, runnable fixtures: one ordinary bug, one shared-state change, and the response-only tasks. Count actual behavior and tool outcomes first, then instruction load and avoidable work. Keep the opt-in scope if any boundary regression appears or the ordinary fix gains nothing over the baseline.
