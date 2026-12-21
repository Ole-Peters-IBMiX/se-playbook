#!/usr/bin/env node
// Deterministic verifier for filled-out stage receipts, contracts, and checklists.
// Prevents agents (especially small/economy models) from advancing gates with
// unfilled `<...>` placeholders, unchecked `- [ ]` items, `TBD`/`TODO`,
// unresolved `NOT-RUN`, or non-existent cited file paths.
//
// Usage:
//   node scripts/verify-checklist.mjs <filled-artifact.md> [--repo <project-root>]
//   node scripts/verify-checklist.mjs --selftest
import { readFileSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const QA_COLUMNS = [
  'AC / Guard Case',
  'Environment @ Artifact ID / SHA',
  'Method & Expected Outcome',
  'Verdict',
  'Observation / Evidence or Blocker',
]

// The shipped QA template uses a Markdown pipe table. An escaped pipe is
// evidence text, not a column boundary. Outer pipes are optional.
function tableCells(line) {
  if (!line.includes('|')) return null
  const text = line.trim()
  const cells = ['']
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char === '\\' && ['\\', '|'].includes(text[i + 1])) {
      cells[cells.length - 1] += char + text[++i]
    } else if (char === '|') {
      cells.push('')
    } else {
      cells[cells.length - 1] += char
    }
  }
  if (cells.length === 1) return null
  if (text.startsWith('|')) cells.shift()
  if (cells.at(-1) === '') cells.pop()
  return cells.map((cell) => cell.trim())
}

export function verifyArtifactText(text, repoRoot = null) {
  const issues = []
  const lines = text.split('\n')
  let qaHeaderLine = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const ln = i + 1
    const cells = tableCells(line)
    const isQaHeader = cells?.length === QA_COLUMNS.length &&
      QA_COLUMNS.every((column, index) => cells[index] === column)
    if (isQaHeader) qaHeaderLine = ln
    else if (!cells) qaHeaderLine = null

    if (/^\s*-\s*\[\s\]\s+/.test(line)) {
      issues.push(`line ${ln}: unchecked checklist item: ${line.trim()}`)
    }
    for (const ph of line.matchAll(/<[^>\n]{2,80}>/g)) {
      // Allow HTML <br> or comparison operators with spaces
      if (/^<(?:br\s*\/?|details|\/details|summary|\/summary)>$/i.test(ph[0])) continue
      issues.push(`line ${ln}: unfilled template placeholder '${ph[0]}'`)
    }
    if (/\b(TODO|TBD|FIXME)\b/.test(line)) {
      issues.push(`line ${ln}: unresolved marker (TODO/TBD/FIXME)`)
    }
    if (qaHeaderLine !== null) {
      const isSeparator = ln === qaHeaderLine + 1 && cells.length === QA_COLUMNS.length &&
        cells.every((cell) => /^:?-+:?$/.test(cell))
      if (!isQaHeader && !isSeparator) {
        if (cells.length !== QA_COLUMNS.length) {
          issues.push(`line ${ln}: invalid QA row; expected ${QA_COLUMNS.length} columns`)
        } else {
          const verdict = cells[3].replace(/^`([^`]*)`$/, '$1').toUpperCase()
          if (verdict === 'NOT-RUN') {
            issues.push(`line ${ln}: unresolved NOT-RUN check`)
          } else if (verdict !== 'PASS' && verdict !== 'FAIL') {
            issues.push(`line ${ln}: invalid QA verdict; use PASS, FAIL, or NOT-RUN`)
          }
        }
      }
    } else {
      // Other receipts may still record pending checks in prose.
      const verdictText = line.replace(/\b(?:zero|vs)\s+NOT-RUN\b/gi, '')
      if (/\bNOT-RUN\b/i.test(verdictText)) {
        issues.push(`line ${ln}: unresolved NOT-RUN check`)
      }
    }
    if (/\bN\/?A\b/.test(line) && !/N\/?A\s*(?:—|--|-|:)\s*\S+/.test(line)) {
      issues.push(`line ${ln}: bare N/A without explicit justification ('N/A — <reason>')`)
    }

    if (repoRoot) {
      for (const ref of line.matchAll(/(?:^|[\s`'(])([A-Za-z0-9_./-]+\.[A-Za-z0-9]+):(\d+)\b/g)) {
        const relPath = ref[1]
        const lineNo = Number(ref[2])
        const full = join(repoRoot, relPath)
        if (!existsSync(full)) {
          issues.push(`line ${ln}: cited file '${relPath}' does not exist under ${repoRoot}`)
        } else {
          const total = readFileSync(full, 'utf8').split('\n').length
          if (lineNo < 1 || lineNo > total) {
            issues.push(`line ${ln}: cited line ${relPath}:${lineNo} out of range (1..${total})`)
          }
        }
      }
    }
  }
  return issues
}

function runSelftest() {
  const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
  // 1) Raw template MUST fail (proving the negative probe catches unfilled templates)
  const rawTemplate = readFileSync(
    join(root, 'skills/secure-coding/assets/security-self-check.template.md'),
    'utf8',
  )
  const badIssues = verifyArtifactText(rawTemplate)
  if (badIssues.length === 0) {
    console.error('verify-checklist selftest FAILED: raw template unexpectedly passed')
    process.exit(1)
  }

  // 2) Properly completed receipt citing a real file:line MUST pass (positive control)
  const validSample = [
    '# Security Self-Check Receipt — #101',
    '- [x] Guard Order enforced at `scripts/lint-repo.mjs:1` | Test: `tests/auth.test.ts::denies_unauth`',
    '- [x] Sinks: N/A — pure in-memory calculation with zero external sinks',
  ].join('\n')
  const goodIssues = verifyArtifactText(validSample, root)
  if (goodIssues.length > 0) {
    console.error('verify-checklist selftest FAILED on valid sample:\n  ' + goodIssues.join('\n  '))
    process.exit(1)
  }

  // 3) Hallucinated file:line MUST fail when --repo is provided
  const fakeFileSample = '- [x] Enforced at `src/does-not-exist.ts:99`'
  const fakeIssues = verifyArtifactText(fakeFileSample, root)
  if (fakeIssues.length === 0) {
    console.error('verify-checklist selftest FAILED: missing cited file was not caught')
    process.exit(1)
  }

  // A QA verdict of NOT-RUN must block the gate, even if the evidence
  // column contains wording allowed for prose comparisons.
  const pendingQa = '| AC-1 | staging @ image-1 | export succeeds | `NOT-RUN` | Local PASS vs NOT-RUN on staging; target unavailable. |'
  const passedQa = '| AC-1 | staging @ image-1 | export succeeds | `PASS` | Export returned the expected rows on staging. |'
  const comparisons = 'Recorded checks run vs NOT-RUN; zero NOT-RUN checks remain.'
  const waivedQa = `${pendingQa}\n- AC-1 waiver: QA owner, approval record 42, staging only.`
  if (!verifyArtifactText(pendingQa).some((issue) => issue.includes('unresolved NOT-RUN check')) ||
      !verifyArtifactText(waivedQa).some((issue) => issue.includes('unresolved NOT-RUN check')) ||
      verifyArtifactText(passedQa).length !== 0 ||
      verifyArtifactText(comparisons).length !== 0) {
    console.error('verify-checklist selftest FAILED: expected NOT-RUN verdict to block while PASS is accepted')
    process.exit(1)
  }

  // Use the same table layout as the QA receipt, not just isolated status words.
  const qaHeader = [
    '| AC / Guard Case | Environment @ Artifact ID / SHA | Method & Expected Outcome | Verdict | Observation / Evidence or Blocker |',
    '|---|---|---|---|---|',
  ].join('\n')
  const qaRow = (verdict, evidence) =>
    `${qaHeader}\n| AC-1 | staging @ image-1 | display job status | ${verdict} | ${evidence} |`
  const qaCases = [
    ['passing verdict with a literal status in its evidence',
      qaRow('`PASS`', 'UI showed `not-run` \\| retry pending, as expected.'), null],
    ['passing verdict without inline code',
      qaRow('PASS', 'Expected status displayed.'), null],
    ['honestly recorded failed verdict',
      qaRow('`FAIL`', 'The wrong status was displayed.'), null],
    ['unrun verdict with a comparison in its evidence',
      qaRow('`NOT-RUN`', 'Local PASS vs NOT-RUN on staging; target unavailable.'),
      'unresolved NOT-RUN check'],
    ['unrun verdict with an owner waiver',
      `${qaRow('`NOT-RUN`', 'Target unavailable.')}\n\n- AC-1 waiver: QA owner, approval record 42, staging only.`,
      'unresolved NOT-RUN check'],
    ['status with no hyphen', qaRow('`NOT RUN`', 'Target unavailable.'), 'invalid QA verdict'],
    ['invented verdict', qaRow('OK', 'Expected status displayed.'), 'invalid QA verdict'],
    ['empty verdict', qaRow('', 'Expected status displayed.'), 'invalid QA verdict'],
  ]
  const failedQaCases = []
  for (const [name, receipt, expectedIssue] of qaCases) {
    const actual = verifyArtifactText(receipt)
    if (expectedIssue ? !actual.some((issue) => issue.includes(expectedIssue)) : actual.length) {
      failedQaCases.push(`${name}: expected ${expectedIssue ?? 'no issues'}; got ${actual.join('; ') || 'no issues'}`)
    }
  }
  if (failedQaCases.length) {
    console.error('verify-checklist selftest FAILED on QA tables:\n  ' + failedQaCases.join('\n  '))
    process.exit(1)
  }

  console.log('verify-checklist selftest OK (controls passed; receipt and QA verdict checks passed)')
}

const args = process.argv.slice(2)
if (args.includes('--selftest')) {
  runSelftest()
  process.exit(0)
}

if (!args.length) {
  console.error('Usage: node scripts/verify-checklist.mjs <artifact.md> [--repo <dir>] | --selftest')
  process.exit(2)
}

const targetFile = resolve(args[0])
const repoIdx = args.indexOf('--repo')
const repoDir = repoIdx !== -1 && args[repoIdx + 1] ? resolve(args[repoIdx + 1]) : null

if (!existsSync(targetFile)) {
  console.error(`verify-checklist FAILED: file not found: ${targetFile}`)
  process.exit(1)
}

const problems = verifyArtifactText(readFileSync(targetFile, 'utf8'), repoDir)
if (problems.length) {
  console.error(`verify-checklist FAILED (${problems.length} issue(s)):\n  ` + problems.join('\n  '))
  process.exit(1)
}
console.log(`verify-checklist OK: ${targetFile}`)
