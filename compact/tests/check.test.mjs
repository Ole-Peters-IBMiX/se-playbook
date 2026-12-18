import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const header = '---\nname: se-compact\ndescription: "A bounded change."\n---\n';
const entry = header + '# Work\n\nRead [the notes](references/risk.md).\n';

function check(t, skill = entry, notes = '# Risk notes\n') {
  const root = mkdtempSync(join(tmpdir(), 'se-compact-check-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'skills', 'se-compact');
  mkdirSync(join(dir, 'references'), { recursive: true });
  writeFileSync(join(dir, 'SKILL.md'), skill);
  if (notes !== null) writeFileSync(join(dir, 'references', 'risk.md'), notes);
  const checker = join(root, 'check.mjs');
  copyFileSync(new URL('../check.mjs', import.meta.url), checker);
  const result = spawnSync(process.execPath, [checker], { encoding: 'utf8' });
  assert.ifError(result.error);
  return result;
}

function rejects(result, message) {
  assert.equal(result.status, 1, result.stdout || result.stderr);
  assert.match(result.stderr, message);
}

test('accepts only a complete entry and reports its size', (t) => {
  const result = check(t, entry.replaceAll('\n', '\r\n'));
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /\b\d+\/500 words\b/);
});

test('enforces the word budget including frontmatter', (t) => {
  const atLimit = entry + 'word '.repeat(500 - entry.trim().split(/\s+/u).length);
  assert.equal(check(t, atLimit).status, 0);
  rejects(check(t, atLimit + 'extra'), /word budget/);
});

test('rejects invalid or empty skill metadata', (t) => {
  rejects(check(t, entry.replace('name: se-compact', 'name: different')), /frontmatter/);
  rejects(check(t, entry.replace('A bounded change.', '   ')), /description/);
  rejects(check(t, entry.replace('A bounded change.', 'x'.repeat(1025))), /description/);
  rejects(check(t, header), /body/);
});

test('rejects absent, empty or unlinked risk notes', (t) => {
  rejects(check(t, entry, null), /references\/risk\.md/);
  rejects(check(t, entry, '  \n'), /references\/risk\.md/);
  rejects(check(t, entry.replace('references/risk.md', 'references/other.md')), /risk notes link/);
});

test('rejects a risk link present only in a comment', (t) => {
  rejects(check(t, header + '# Work\n\n<!--\nRead [the notes](references/risk.md).\n-->\n'), /risk notes link/);
});
