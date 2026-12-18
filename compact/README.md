# SE Playbook Compact

**One skill for taking a software change from intent to evidence.** Use it when you want an agent to make the smallest useful change, verify it, and tell you what still needs a human decision. The normal path is one `SKILL.md`, no workflow engine, and no mandatory ticket or receipt file.

## Start here

Copy [`skills/se-compact/`](skills/se-compact/) to a skill directory your runner discovers. For example, from this directory, for a runner using `.agents/skills/` (replace the destination with your project's path):

```sh
dest=/path/to/project/.agents/skills
mkdir -p "$dest" && [ ! -e "$dest/se-compact" ] && [ ! -L "$dest/se-compact" ] && cp -R skills/se-compact "$dest/"
```

Then tell the agent, for example:

> Use se-compact. Fix the export when an input has no rows. Keep the output format unchanged. Work locally and tell me what you verified.

If your runner does not discover skills, give it [`SKILL.md`](skills/se-compact/SKILL.md) as instructions and make its sibling `references/` available. The skill does not grant tools, permission, or background execution.

## The workflow

1. **Agree on the outcome.** Establish what must change and what must stay true. Inspect enough to find the relevant boundary. Decide reversible details yourself; ask when the answer changes scope, risk, or authority.
2. **Make the smallest useful change.** For a bug, capture the failure before fixing it when possible. If the same failure survives two attempts, stop editing and investigate rather than guessing again.
3. **Check it and hand it back.** Exercise the changed behavior and relevant failure path. State what changed, what you actually observed, and what's left. If you couldn't verify something, say so.

Ordinary local work does not need a formal kickoff, separate reviewer, or generated receipt. A disposable prototype uses synthetic data and a smoke check; review it as real work before promoting it. For changes involving trust boundaries, persistent/shared state, migrations, or hard-to-undo actions, read the [risk notes](skills/se-compact/references/risk.md) and apply the safeguards that match the risk. Preparation is not permission to publish, merge, or deploy.

## When the inputs or the run get bigger

- **Audio and video:** Use them only when the evidence matters. With suitable tools and permission, record the source and timestamp and separate observations from interpretations. Otherwise, work from a transcript or stills and name what those cannot establish. Never claim to have heard or seen something you didn't access.
- **Interrupted work:** Leave a short checkpoint with the goal, workspace state, evidence, and next action or blocker. Put it somewhere the next session can access. The next session checks what's changed and whether it still has permission before continuing. No session-length or autonomy guarantee.

## What you get

A compact handoff, not a document bundle. For example:

> **Changed:** Header-only exports now succeed; the format is unchanged.
>
> **Checked:** `pytest -q tests/test_export.py` — 4 passed, including empty input and malformed rows.
>
> **Remaining:** No live export run. No push or deployment.

Use a test name, evidence location, or command with its observed result as appropriate. Don't paste sensitive inputs or full logs by default. A reported result is a lead a reviewer can check, not an attestation.

## Validate and evaluate

Only the `skills/se-compact/` directory is needed at runtime. To check this contribution locally (Node.js 18+, no packages):

```sh
node --test tests/check.test.mjs
node check.mjs
```

The checker enforces a 500-word budget for the entire entry file and checks its metadata and reference. It does not prove that the skill improves agent behavior. The [evaluation prompts](evals/prompts.md) and [scoring guide](evals/scoring.md) provide a repeatable comparison against running without a playbook or with another playbook. Until a model has been measured, no quality or cost claim is made for it.
