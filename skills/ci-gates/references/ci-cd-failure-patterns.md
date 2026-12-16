# CI/CD failure patterns (product-neutral)

Read when a pipeline fails and you must decide: code problem or platform
problem?

## 1. Image pull: `unauthorized ... action: pull`
The runner/agent lacks registry credentials for the pinned image. Not a
code issue. Check: does the same pipeline pass on branch builds but fail on
PR builds? Different jobs carry different credentials — classic split. Fix
belongs to the platform owner (add the credential), never by switching to
an unapproved registry.

## 2. Stage dies in milliseconds
A stage that should run minutes fails in <1s: the stage could not even
start (image pull, missing tool, bad command). Look at the first error
line, not the stage summary.

## 3. "This commit cannot be built"
Generic Jenkins/CI status for "the PR build failed". Always open the
console log — the real reason is one line deeper.

## 4. Policy scanners matching the wrong files
Glob-based policy checks (e.g. `*dockerfile*`) can match unrelated files
by name collision and emit false findings. Fix the scanner's glob or
file a documented exemption with the platform owner — never rename a
file to evade a policy check.

## 5. Scanner auto-creates issues
Some pipelines open issues automatically on findings. Verify whether the
issue is real before triaging; close false positives with a reason.

## 6. Flaky first push / hook timeouts
Server-side hooks (secret scans) can time out on first contact. Retry once;
if it persists, it is a platform incident.

## 7. Green branch build, red PR build (same code)
Different job configs. Compare: credentials, agent pool, Jenkinsfile source
(the PR build uses the Jenkinsfile **from the PR branch** — a branch that
predates a pipeline change runs the old pipeline).
