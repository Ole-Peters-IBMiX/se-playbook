import { readFileSync } from 'node:fs';

const MAX_WORDS = 500;
const skill = (path) => new URL(`./skills/se-compact/${path}`, import.meta.url);

function read(path) {
  const url = skill(path);
  try {
    return readFileSync(url, 'utf8').replaceAll('\r\n', '\n');
  } catch (error) {
    throw new Error(`${path} could not be read (${error.code ?? error.message})`);
  }
}

function check() {
  const entry = read('SKILL.md');
  // Deliberately check this file's canonical form, not arbitrary YAML.
  const metadata = /^---\nname: se-compact\ndescription: ("[^\n]*")\n---\n/u.exec(entry);
  if (!metadata) throw new Error('SKILL.md frontmatter must have name se-compact and a quoted description');

  let description;
  try {
    description = JSON.parse(metadata[1]);
  } catch {
    throw new Error('SKILL.md description must be a valid double-quoted string');
  }
  if (!description.trim() || [...description].length > 1024 || /\p{Cc}/u.test(description)) {
    throw new Error('SKILL.md description must be nonempty, single-line text of at most 1024 characters');
  }

  const body = entry.slice(metadata[0].length).trim();
  if (!body) throw new Error('SKILL.md needs a body');
  const prose = body.replace(/<!--[\s\S]*?(?:-->|$)/gu, '');
  if (!/\[[^\]\n]+\]\(references\/risk\.md\)/u.test(prose)) {
    throw new Error('SKILL.md is missing the risk notes link');
  }
  if (!read('references/risk.md').trim()) throw new Error('references/risk.md is empty');

  const words = entry.trim().split(/\s+/u).length;
  if (words > MAX_WORDS) throw new Error(`SKILL.md exceeds its ${MAX_WORDS}-word budget (${words} words)`);
  console.log(`se-compact: entry and risk notes checked; ${words}/${MAX_WORDS} words`);
}

try {
  check();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
