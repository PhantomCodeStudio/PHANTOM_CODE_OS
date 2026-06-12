# Component System

**Source of truth for how Phantom Code uses, adapts, and rejects components.**

---

## Core Rule

Components serve the design. The design does not serve the components.

No component is dropped into a Phantom Code project without being assessed, adapted, and aligned to the visual direction. Raw pasting is not allowed.

---

## Downloaded Components

Downloaded components may be used as a **technical foundation only**.

Rules:
- Inspect the component's structure and logic before using it
- Strip any visual styling that conflicts with the Phantom Code design direction
- Rebuild the visual layer to match the approved style
- Rename variables and classes to fit the project naming system
- Remove unused props, default states, and irrelevant fallbacks
- Test the adapted component in isolation before integrating
- Document the source of the component in the project report

Downloaded components must never:
- Be pasted raw into production
- Control the visual direction of the project
- Introduce design patterns that conflict with the approved style
- Import external fonts or colors that override the project system

---

## Awwwards Components

Awwwards components and reference sites may be used for **inspiration and technical reference only**.

Rules:
- Study the interaction or animation technique
- Understand how the effect is achieved technically
- Rebuild the effect from scratch using the Phantom Code visual system
- Do not copy code directly from Awwwards reference sites
- Do not replicate the exact visual identity of a reference site
- Use the technique — not the design

The goal is to understand what is possible and build something original using that knowledge.

---

## Adapting Components

Every component used in a Phantom Code project must be adapted:

1. Assess: Does this component serve the visual direction?
2. Strip: Remove visual styles that do not belong
3. Rebuild: Apply the Phantom Code color system, typography, motion, and spacing
4. Test: Verify the component works on desktop and mobile
5. Integrate: Place the component in context and review against the full page
6. Document: Note the source and changes made in the project report

---

## Rejecting Components

Reject any component that:

- Is visually generic with no adaptation path
- Would require more effort to fix than to build from scratch
- Introduces patterns that conflict with the approved visual direction
- Has poor performance characteristics (heavy bundle, layout thrash, unoptimized animation)
- Is built for a different design system with no clean migration path

When a component is rejected, build the equivalent from scratch aligned to the Phantom Code standard.

---

## Component Classification

Apply this classification before using any component:

| Class | Meaning |
|---|---|
| **USE** | Component fits well, minimal adaptation needed |
| **ADAPT** | Component has good bones, visual layer needs rebuilding |
| **REFERENCE ONLY** | Study the technique only, build from scratch |
| **REJECT** | Component does not serve this project — do not use |
| **UNKNOWN** | Needs further inspection before a decision |

Document the classification in the project report.
