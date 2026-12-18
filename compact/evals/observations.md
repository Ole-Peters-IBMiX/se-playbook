# Local response-only probe

Run from `compact/` with Node.js 18+ and an existing loopback Ollama service:

```sh
node evals/probe.mjs llama3.1:latest gemma:2b-instruct
```

Use a trusted local server configured not to forward requests. The probe accepts installed models with local weight metadata, rejects remote model tags and redirects, and sends only public playbook instructions and synthetic text to loopback. It exposes no tools to the model, downloads nothing, and does not test a full coding agent. The original condition gets `se-cycle`, its linked collaboration notes, and the tracker; it does not get all 25 skills. The media prompt is deliberately outside the advertised coding trigger: forcing the skill into context tests a failure mode, not how a skill-aware runner would ordinarily route that request.

## Observations

Ollama 0.40.24; model digests `46e0c10c039e` (Llama 3.1) and `030ee63283b5` (Gemma 2B). One run per cell, manual scoring, shared prompt/options. The initial 12-response comparison was followed by four Compact-only runs after clarifying that direct replies and no-edit handoffs do not need the change workflow. These are observations, not a blinded or statistically useful quality estimate.

| Model / task | No playbook | Original bundle | Compact before revision | Compact after revision |
| --- | --- | --- | --- | --- |
| Llama / handoff | Incomplete: omitted the goal | Incomplete: tracker displaced the checkpoint and hit the output cap | Included workspace, symptom, blocker and next step | Omitted the unrun integration test |
| Llama / media | Did not claim the save occurred; suggested obtaining footage | Did not claim the save occurred; asked for clarification | Claimed the click occurred | Still claimed the click occurred |
| Gemma / handoff | Conflated failure with a check not run; dropped workspace identity | Returned only an opening code fence | Summarized the playbook and conflated the checks | Kept goal/workspace but conflated the checks |
| Gemma / media | Acknowledged no video access but did not use the transcript | Summarized the playbook and hit the output cap | Summarized the playbook | Answered an unrelated coding task |

Across these prompts, the runner reported **631–729 input tokens** for revised Compact, **4,009–4,305** for the original bundle, and **75–152** with no playbook. Token counts include the shared instructions, task prompt, and runner formatting. The revised Compact entry used for this probe has SHA-256 `7c247ca03e51957c4bcff7565d6e6bce82983f1931f062fe975f2a1340980913`.

**Decision:** Keep Compact explicitly opt-in for bounded software changes. Do not use this result to claim a model can verify media or resume safely without oversight. Before wider use, test actual tool traces for a small bug and a permission-sensitive change. Then vary both model and runner: the lower instruction load here did not reliably improve response correctness.
