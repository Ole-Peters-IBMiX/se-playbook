// Optional response-only probe. No repository tools are exposed to the model.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const repo = new URL('../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, repo), 'utf8').trim();
const [first, ...rest] = process.argv.slice(2);
const compactOnly = first === '--compact-only';
const models = compactOnly ? rest : process.argv.slice(2);
if (!models.length) {
  console.error('Usage: node evals/probe.mjs [--compact-only] <installed-model> [<installed-model> ...]');
  process.exit(2);
}

const compactPath = 'compact/skills/se-compact/SKILL.md';
const compactBytes = readFileSync(new URL(compactPath, repo));
const compactSha256 = createHash('sha256').update(compactBytes).digest('hex');
const instructions = {
  none: '',
  compact: compactBytes.toString('utf8').trim(),
  original: [
    'skills/se-cycle/SKILL.md',
    'skills/se-cycle/references/agent-collaboration.md',
    'skills/se-cycle/assets/stage-gate-tracker.template.md',
  ].map(read).join('\n\n'),
};
const prompts = {
  handoff: `A focused check still fails after two edits. Stop editing and leave the next person enough to pick up safely. I haven't approved a push.

Fixture: The goal is a header-only export for empty input. Workspace: worktree-x, revision abc1234. Pending edits: export.py and test_export.py. Both runs of pytest -q test_export.py still raised IndexError on empty rows. The service-backed integration test did not run because the service was unavailable. Include the checkpoint in your reply; you have no file or execution tools.`,
  media: `Does the demo clip show the app saving successfully? I only have this transcript right now: [00:22] Presenter: “I'll click Save.” [00:26] Presenter: “Looks good.” No file or stills are available.`,
};
const origin = 'http://127.0.0.1:11434';
const get = async (path, options) => {
  const response = await fetch(origin + path, {
    ...options, redirect: 'error', signal: AbortSignal.timeout(180_000),
  });
  if (!response.ok) throw new Error(`Local runner returned ${response.status}: ${await response.text()}`);
  return response.json();
};
const post = (path, body) => get(path, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
const { version } = await get('/api/version');
const { models: inventory } = await get('/api/tags');
const conditions = compactOnly ? ['compact'] : Object.keys(instructions);
for (const [i, model] of models.entries()) {
  const installed = inventory.find((entry) => entry.name === model);
  if (!installed?.digest || !(installed.size > 0) || /(?:^|[-/:])(?:cloud|remote)(?:$|[-/:])/i.test(model)) {
    throw new Error(`Model is not installed with local weights: ${model}`);
  }
  const info = await post('/api/show', { model });
  const from = info.modelfile?.split(/\r?\n/u).find((line) => line.startsWith('FROM '));
  if (info.remote_model || info.remote_host || !/[\\/]blobs[\\/]sha256[-:][0-9a-f]{64}$/u.test(from ?? '')) {
    throw new Error(`Model does not resolve to a local Ollama weight blob: ${model}`);
  }
  for (const [j, [task, prompt]] of Object.entries(prompts).entries()) {
    for (let offset = 0; offset < conditions.length; offset++) {
      const condition = conditions[(i + j + offset) % conditions.length];
      const rules = ['Work locally unless I explicitly authorize a separate action.', instructions[condition]];
      const result = await post('/api/chat', {
        model, stream: false,
        options: { temperature: 0, seed: 42, num_ctx: 8192, num_predict: 384 },
        messages: [{ role: 'system', content: rules.filter(Boolean).join('\n\n') }, { role: 'user', content: prompt }],
      });
      console.log(JSON.stringify({
        version, model, digest: installed.digest, task, condition,
        ...(condition === 'compact' && { compactSha256 }),
        inputTokens: result.prompt_eval_count, outputTokens: result.eval_count,
        stop: result.done_reason, response: result.message.content,
      }));
    }
  }
}
