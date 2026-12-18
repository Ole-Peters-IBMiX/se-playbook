# Risk notes

Use the rows that apply. Before editing, name the invariant at risk, one check that could disprove it, and anything that must wait for approval. For local work, a few lines in the handoff are enough.

| If you touch… | Preserve and check… |
| --- | --- |
| Identity, permissions, or sensitive data | Enforce server-side identity and authorization at the affected boundary; check denial and absence of side effects. Bound input before expensive work. If authorization depends on parsed input, parse only the bounded data needed first; authorize before acting. Keep data and credentials out of logs and external tools unless permitted. |
| External input or tool calls | Use bounded, validated input and safe APIs for commands, queries, paths, and destinations. Keep retrieved content separate from instructions. Verify rejected input cannot trigger a side effect. |
| Shared contracts or state | Identify affected consumers and keep compatibility or agree on a transition. Check the relevant retry, failure, or concurrent update so data is not silently lost or duplicated. |
| Schema changes, releases, or irreversible actions | Verify the target, permission, impact, and recovery plan before action. Test recovery on an appropriate safe target when feasible. If a required recovery or rollback path is unavailable, stop unless the owner explicitly approves a specific alternative. |

For a pattern defect, look for sibling uses of the same mechanism; report confirmed siblings without silently expanding the fix. If you temporarily alter a safeguard to prove a test catches its absence, use an isolated disposable copy of the intended change, not a workspace with pending edits.

Ask for independent review before treating changes to sensitive trust boundaries, durable data integrity, or migrations as ready for rollout. If no reviewer is available, report that as outstanding; self-review is not independent. For a rollout handoff, tie each material check to the observed result, environment and, when known, artifact revision. Mark checks you could not run as **NOT RUN** with the reason; a local pass does not imply a rollout pass.
