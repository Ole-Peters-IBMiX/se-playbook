---
name: deck-authoring
description: "Turn engineering outputs (specs, findings, postmortems, plans) into validated presentation decks using a user-supplied template — extracting layout contracts as JSON, gating on outline approval, and visually auditing rendered slides."
compatibility: "Git repository; bring-your-own presentation template"
metadata:
  stage: "verify"
  tier: "economy"
  triggers: "make a deck, presentation, slides, present findings, deck from report"
---

# Deck Authoring (Contract-Driven, Template-Agnostic)

For plain prose or a single diagram, write Markdown/SVG instead. Load this
skill only when a slide deliverable is requested. Read
[references/deck-contract-mechanism.md](references/deck-contract-mechanism.md)
for the 3-artifact architecture.

## Ordered Checklist

1. **Resolve Template Input Outside Git.**
   - Locate the binary template via: **(1)** explicit user path, **(2)** documented
     project location, or **(3)** asking the user. Never commit binary `.pptx`
     templates into shared git history; version only the small JSON contract.
2. **Extract Layout Contract JSON.**
   - Extract layout IDs, placeholder slot names, character/line limits, and
     theme tokens once per template version.
3. **Propose Slide-by-Slide Outline & STOP for Human Gate.**
   - List slide number, layout ID, and one-sentence takeaway per slide.
   - **HARD GATE:** write zero slide content until the human approves the outline.
4. **Author Deck Content as JSON & Validate.**
   - Reference contract layout IDs, cite the evidence source for every metric
     or claim on the slide, and run the slot validator until zero unknown
     layouts, missing sources, or text overflows remain.
5. **Build & Visually Inspect Rendered Images.**
   - Render slides to images and inspect every slide for text clipping, overlap,
     or broken contrast before delivery.

## Exit Gate
Outline approved by human; validator exit `0`; every claim sourced; rendered
slide images visually verified clean.
