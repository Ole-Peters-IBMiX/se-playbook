# Contract-based deck building — how the mechanism works

The reusable core of any template-driven deck toolchain is three artifacts
plus one gate:

1. **Layout contract (JSON)** — extracted from the binary template:
   layout ids, per-slot placeholder names and size limits, theme tokens.
   Extraction is a one-time script over the template file; the contract is
   small (tens of KB) and diff-able, so it can live in a repo while the
   template cannot.
2. **Deck content (JSON)** — slides as data: contract layout id + slot
   values + metadata (act/intent/source). This is reviewable in an MR.
3. **Builder + validator** — validator refuses unknown layouts, missing
   sources, over-limit text; builder merges content + contract + template
   into the final artifact. A style audit and a render-to-image check
   close the loop.

Gate: the human approves the slide-by-slide outline before any content is
written. Everything after that is mechanical and verifiable.

Why this generalizes: swapping the brand means swapping only the template
and re-extracting the contract. The workflow, the content format, the
validation rules and the gate never change — which is why the playbook
skill stays brand-free and template-agnostic.
