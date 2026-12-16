#!/usr/bin/env node
// Repo & agentskills.io validator:
// 1) Strict agentskills.io YAML frontmatter schema, naming, and description limits
// 2) Progressive-disclosure line-count budget (<= 250 lines playbook cap; < 500 spec cap)
// 3) Self-contained 1-level-deep relative links inside each skill folder
// 4) Full index/stage/tier/receipt synchronization across SKILL.md, AGENTS.md, and playbook.yaml
// 5) Secret, credential, and private-key hygiene across all tracked files
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs'
import { join, normalize } from 'node:path'

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const problems = []

const ALLOWED_TOP_KEYS = new Set([
  'name',
  'description',
  'license',
  'compatibility',
  'metadata',
  'allowed-tools',
])
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const VALID_TIERS = new Set(['reasoning', 'economy', 'any'])
const MAX_SKILL_LINES = 250

function parseFrontmatter(raw, label) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) {
    problems.push(`${label}: missing YAML frontmatter block`)
    return null
  }
  const top = {}
  const metadata = {}
  let inMetadata = false

  for (const [idx, line] of m[1].split('\n').entries()) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    if (line.startsWith('  ')) {
      if (!inMetadata) {
        problems.push(`${label}: unexpected indented YAML at frontmatter line ${idx + 2}`)
        continue
      }
      const sub = line.match(/^  ([a-z0-9_-]+):\s*(.+)$/)
      if (!sub) {
        problems.push(`${label}: invalid metadata entry '${line.trim()}'`)
        continue
      }
      const [, k, rawVal] = sub
      metadata[k] = stripYamlScalar(rawVal, `${label} metadata.${k}`)
      continue
    }
    inMetadata = false
    const kv = line.match(/^([a-z0-9-]+):\s*(.*)$/)
    if (!kv) {
      problems.push(`${label}: invalid frontmatter line '${line}'`)
      continue
    }
    const [, key, rawVal] = kv
    if (!ALLOWED_TOP_KEYS.has(key)) {
      problems.push(`${label}: non-standard agentskills.io frontmatter key '${key}' (move custom fields under 'metadata:')`)
    }
    if (key === 'metadata') {
      inMetadata = true
      top.metadata = metadata
    } else {
      top[key] = stripYamlScalar(rawVal, `${label} ${key}`)
    }
  }
  return top
}

function stripYamlScalar(val, label) {
  const trimmed = val.trim()
  if (!trimmed) return ''
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  if (trimmed.includes(': ')) {
    problems.push(`${label}: unquoted colon ': ' in YAML scalar breaks strict parsers — wrap value in quotes`)
  }
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    problems.push(`${label}: inline YAML collection not allowed here; use scalar string`)
  }
  return trimmed
}

// 1) Validate every skills/<dir>/SKILL.md against agentskills.io + playbook rules
const skillsDir = join(root, 'skills')
const skillMetaByName = new Map()
const skillNames = existsSync(skillsDir)
  ? readdirSync(skillsDir)
      .filter((d) => statSync(join(skillsDir, d)).isDirectory())
      .sort()
  : []

for (const dirName of skillNames) {
  const skillRoot = join(skillsDir, dirName)
  const skillFile = join(skillRoot, 'SKILL.md')
  if (!existsSync(skillFile)) {
    problems.push(`skills/${dirName}: missing SKILL.md`)
    continue
  }
  if (existsSync(join(skillRoot, 'reference'))) {
    problems.push(`skills/${dirName}: uses legacy 'reference/' singular; rename to 'references/' per agentskills.io`)
  }

  const text = readFileSync(skillFile, 'utf8')
  const lineCount = text.split('\n').length
  if (lineCount > MAX_SKILL_LINES) {
    problems.push(`skills/${dirName}/SKILL.md: ${lineCount} lines exceeds progressive-disclosure cap (${MAX_SKILL_LINES})`)
  }

  const fm = parseFrontmatter(text, `skills/${dirName}/SKILL.md`)
  if (!fm) continue

  if (!fm.name) {
    problems.push(`skills/${dirName}/SKILL.md: missing required 'name'`)
  } else {
    if (fm.name.length > 64 || !NAME_RE.test(fm.name)) {
      problems.push(`skills/${dirName}/SKILL.md: invalid agentskills.io name '${fm.name}'`)
    }
    if (fm.name !== dirName) {
      problems.push(`skills/${dirName}/SKILL.md: frontmatter name '${fm.name}' != directory '${dirName}'`)
    }
  }

  if (!fm.description || fm.description.length > 1024) {
    problems.push(`skills/${dirName}/SKILL.md: 'description' must be 1..1024 characters`)
  }
  if (fm.compatibility && fm.compatibility.length > 500) {
    problems.push(`skills/${dirName}/SKILL.md: 'compatibility' exceeds 500 characters`)
  }

  const md = fm.metadata || {}
  if (!md.stage) problems.push(`skills/${dirName}/SKILL.md: missing metadata.stage`)
  if (!md.tier || !VALID_TIERS.has(md.tier)) {
    problems.push(`skills/${dirName}/SKILL.md: metadata.tier '${md.tier}' must be reasoning | economy | any`)
  }
  if (!md.triggers) problems.push(`skills/${dirName}/SKILL.md: missing metadata.triggers`)

  skillMetaByName.set(dirName, md)

  // Verify local markdown links resolve inside the skill folder and stay <= 1 subdir deep
  for (const linkMatch of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const href = linkMatch[1].split('#')[0].trim()
    if (!href || /^https?:\/\//.test(href)) continue
    const clean = normalize(href)
    if (clean.startsWith('..') || clean.startsWith('/')) {
      problems.push(`skills/${dirName}/SKILL.md: link '${href}' escapes skill directory (breaks standalone portability)`)
      continue
    }
    const parts = clean.split('/')
    if (parts.length > 2) {
      problems.push(`skills/${dirName}/SKILL.md: link '${href}' exceeds 1-level subdirectory depth recommended by agentskills.io`)
    }
    if (!existsSync(join(skillRoot, clean))) {
      problems.push(`skills/${dirName}/SKILL.md: broken relative link '${href}'`)
    }
  }
}

// 2) AGENTS.md index lists every skill with matching stage and tier
const agents = readFileSync(join(root, 'AGENTS.md'), 'utf8')
for (const name of skillNames) {
  const rowRe = new RegExp(
    `^\\|\\s*\\x60skills/${name}\\x60\\s*\\|\\s*\\x60([^\\x60]+)\\x60\\s*\\|\\s*\\x60([^\\x60]+)\\x60\\s*\\|`,
    'm',
  )
  const m = agents.match(rowRe)
  if (!m) {
    problems.push(`AGENTS.md: table missing or malformed row for skills/${name}`)
    continue
  }
  const meta = skillMetaByName.get(name)
  if (meta && m[1] !== meta.stage) {
    problems.push(`AGENTS.md: skills/${name} stage '${m[1]}' != SKILL.md metadata.stage '${meta.stage}'`)
  }
  if (meta && m[2] !== meta.tier) {
    problems.push(`AGENTS.md: skills/${name} tier '${m[2]}' != SKILL.md metadata.tier '${meta.tier}'`)
  }
}

// 3) playbook.yaml synchronization, receipt file existence & cycle stage coverage
const pb = readFileSync(join(root, 'playbook.yaml'), 'utf8')
const cycleMatch = pb.match(/^cycle:\n((?:  - .*\n)+)/m)
const stages = cycleMatch
  ? [...cycleMatch[1].matchAll(/^  - (\S+)$/gm)].map((m) => m[1])
  : []
if (!stages.length) problems.push('playbook.yaml: no cycle stages found')

const pbEntries = new Map()
const skillsSection = pb.split(/^skills:\n/m)[1]?.split(/^[a-z]+:/m)[0] || ''
for (const block of skillsSection.split(/^  - name: /m).slice(1)) {
  const lines = block.trimEnd().split('\n')
  const name = lines[0].trim()
  const entry = {}
  for (const l of lines.slice(1)) {
    const kv = l.match(/^    ([a-z]+):\s*(.+)$/)
    if (kv) entry[kv[1]] = kv[2].trim()
  }
  pbEntries.set(name, entry)
}

for (const name of skillNames) {
  if (!pbEntries.has(name)) {
    problems.push(`playbook.yaml: missing skill '${name}'`)
    continue
  }
  const pbEntry = pbEntries.get(name)
  const meta = skillMetaByName.get(name)
  if (meta && pbEntry.stage !== meta.stage) {
    problems.push(`playbook.yaml: '${name}' stage '${pbEntry.stage}' != SKILL.md '${meta.stage}'`)
  }
  if (meta && pbEntry.tier !== meta.tier) {
    problems.push(`playbook.yaml: '${name}' tier '${pbEntry.tier}' != SKILL.md '${meta.tier}'`)
  }
  if (pbEntry.stage !== 'master' && stages.length && !stages.includes(pbEntry.stage)) {
    problems.push(`playbook.yaml: '${name}' stage '${pbEntry.stage}' not in cycle`)
  }
  if (pbEntry.receipt && !existsSync(join(root, pbEntry.receipt))) {
    problems.push(`playbook.yaml: '${name}' receipt '${pbEntry.receipt}' does not exist`)
  }
}
for (const name of pbEntries.keys()) {
  if (!skillMetaByName.has(name)) {
    problems.push(`playbook.yaml: entry '${name}' has no skills/${name} folder`)
  }
}

const coveredStages = new Set([...pbEntries.values()].map((e) => e.stage))
for (const st of stages) {
  if (!coveredStages.has(st)) {
    problems.push(`playbook.yaml: cycle stage '${st}' has no skill assigned`)
  }
}

// 4) Secret-shaped content scan across tracked text files
const SECRET_PATTERNS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}|glpat-[A-Za-z0-9_-]{20}|xox[baprs]-[A-Za-z0-9-]{10,})\b/,
  /\b(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*['"][^'"<]{8,}['"]/i,
]
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === '.scratch' || e.name === 'node_modules') continue
    const p = join(dir, e.name)
    if (e.isDirectory()) { walk(p); continue }
    if (!/\.(md|ya?ml|json|txt|js|mjs|ts|sh|py)$/.test(e.name)) continue
    const text = readFileSync(p, 'utf8')
    for (const re of SECRET_PATTERNS) {
      if (re.test(text)) problems.push(`${p.replace(root + '/', '')}: secret-shaped content (${re})`)
    }
  }
}
walk(root)

if (problems.length) {
  console.error('se-playbook lint FAILED:\n  ' + problems.join('\n  '))
  process.exit(1)
}
console.log(`se-playbook lint OK (${skillNames.length} skills, agentskills.io compliant)`)
