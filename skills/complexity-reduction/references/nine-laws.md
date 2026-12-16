# The Nine Laws

All complexity reductions reduce to these. Apply them as a checklist
against any piece of code.

1. **One fact, one place (single source of truth).** Extract once, reuse
   everywhere. Every duplicate is a future contradiction.
2. **Decide at one boundary.** Calculation (what is wrong) is separate
   from policy (what we do: status/abort). The boundary where the effect
   happens is the decision place.
3. **Carry only what is consumed (YAGNI).** No field, constant,
   abstraction or check that nobody uses. Unused code costs reading and
   lies about intent.
4. **Proximity (cohesion/locality).** Helpers, constants and classes live
   where they are used; base classes only once there is a real second
   user.
5. **Visibility = usage (encapsulation).** Internal stays private.
   Expose only what the outside needs.
6. **The name is the documentation.** Verbs for actions, domain
   language, no misleading prefixes. Code is read far more than written.
7. **Don't unify blindly — respect intent.** Some separation is
   deliberate. Understand before merging.
8. **The model follows real output.** Types are contracts driven by what
   is actually consumed, not by "might be needed".
9. **Hygiene is quality.** Build context, dead files and centralised
   config are part of the system, not afterthoughts.

**The meta-law behind all nine:**
> Good code minimises how much you must hold in your head to change it
> safely.

A long review in which the architect asks the *same question 34 times*
is the same law in 34 costumes: *fewer places that must be thought of
together; clearer places when they remain.*
