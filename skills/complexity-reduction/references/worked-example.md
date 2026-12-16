# Worked Example — parser spaghetti → clean pipeline

A real transformation, anonymised — evidence of one case, not a
benchmark of this skill (the method predates the written skill):
a small upload parser ("it runs,
nobody understands it") went through one review round in which the
architect left 34 comments — all asking the *same question*: *"what is
the smallest self-contained truth here, and where is its only correct
home?"*

## What changed (the shape of the result)
- **Read vs validate vs persist separated.** Parsers only read and raise
  input errors; the validator only checks across records and returns
  findings; persistence only writes. Each job got one home.
- **Decision moved to the handler.** Validators no longer raise; the
  entry point decides the response (400/200/500) from the findings'
  severity. Calculation separated from policy.
- **One conversion point.** Cells are converted once into target records
  using the table model as the source of truth; persistence no longer
  re-converts.
- **Deduplication.** One sheet loader; the identifier extracted once and
  reused; single constant/config locations.
- **Deletion.** Single-use wrappers, unused helpers/modules, speculative
  year-range checks, over-granular exception lists — removed. The module
  shrank ~1125 → 949 lines while gaining tests.
- **Hardening.** The write-gate moved to just before the transaction;
  technical faults logged as exception *types* only; structured response
  body; dev-only scripts excluded from the image.

## How the review comments map to the laws
Each comment = a smell in playbook 01 + a move in playbook 02/03. A few
anchors:
- "reuse the identifier already extracted" → Law 1.
- "put the 400 decision in the handler; validators don't raise" → Law 2.
- "the finding needs only severity + message; the rest isn't consumed" /
  "remove the year check" / "not used anymore, remove" → Law 3.
- "make it private", "move it where it's used", "this belongs on the
  class, not in config" → Laws 4 & 5.
- "these two error types were separate on purpose, revert" → Law 7.
- "the destructive-action gate goes right before the write" → Law 2 +
  production edge guard.
- "dev scripts out of the image", "move the constant to config" → Law 9.

## The transferable lesson
The jump was not "know more of the language". It was **disciplined
application of one question, repeated.** Start by naming the jobs
(playbook 01), draw the pipeline, then run playbook 02 in small steps,
then 03 to make it deployable. The author quickly coded the working
first version — that was the correct *start*; the missing skill was the
*pruning*.
