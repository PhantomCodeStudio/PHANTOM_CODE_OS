# Skill — Build From Components

**Category:** Frontend
**Purpose:** Execute a Phantom Code frontend build using the approved component plan, adapting all components to the visual system before use. Ensures no component is used raw and every build reflects the Phantom Code design standard.

---

## When to Use This Skill

Use this skill when:
- Beginning a frontend build using downloaded components or Awwwards references
- A build requires component adaptation before use
- A section needs to be built using a combination of original code and adapted components

Do not use this skill to copy-paste components without reading this process.

---

## Required Inputs

Before executing, confirm these inputs are available:

- Approved client website direction document
- Approved component plan (which components, their source, their classification)
- Section architecture from the homepage layout plan
- Visual direction confirmed

If the component plan is missing — stop. Do not begin building without knowing what components will be used and how they will be adapted.

---

## Step-by-Step Execution

### Step 1 — Read the Direction and Component Plan

Read:
- The approved direction document
- The component plan
- The section architecture

Confirm which sections need which components before writing any code.

### Step 2 — Apply Component Classification

For every component in the plan, confirm its classification:
- **USE** — can be implemented with minor adjustments
- **ADAPT** — must be rebuilt or heavily modified to match the visual system
- **REFERENCE ONLY** — do not use the component directly; build your own implementation inspired by the technique
- **REJECT** — do not use; replace with an original build
- **UNKNOWN** — investigate before proceeding

Never use a REFERENCE ONLY or REJECT component directly. Never use an UNKNOWN component without first resolving its classification.

### Step 3 — Adapt Each Component

For every ADAPT classification:
- Strip out design decisions that conflict with the approved visual direction
- Rebuild styling using the approved typography, color, and spacing
- Replace generic animations with the approved motion language
- Verify the component works at all required breakpoints: 375px, 768px, 1024px, 1280px, 1440px
- Verify the component meets the 60fps animation target

For every USE classification:
- Apply the approved typography and color system
- Verify responsive behavior
- Verify animation performance

For every REFERENCE ONLY classification:
- Build your own implementation from scratch inspired by the technique
- Do not copy the source code

### Step 4 — Build the Section

For each section in the architecture:
1. Build the structure (HTML/JSX)
2. Apply the adapted components
3. Apply typography from the approved direction
4. Apply motion from the approved motion language
5. Verify desktop layout
6. Verify mobile layout at 375px
7. Check console for errors — zero tolerance

### Step 5 — Verify Each Section Before Moving to the Next

Do not build all sections and then check. Verify each section before proceeding:
- Desktop renders correctly
- Mobile renders correctly
- No console errors
- No horizontal overflow
- Animations play correctly

### Step 6 — Document Component Usage

In the project report, document:
- Which components were used and their classification
- What adaptations were made to each component
- Which components were rejected and what replaced them

---

## Rules

- No component may be used raw without adaptation
- REFERENCE ONLY components must be rebuilt from scratch — never pasted
- All components must work at 375px, 768px, 1024px, 1280px, 1440px
- Zero console errors before declaring any section complete
- 60fps animation target must be maintained
- All component sources must be documented in the project report

---

## Common Mistakes to Avoid

- Pasting a downloaded component directly without stripping its design system
- Using REFERENCE ONLY components as copy-paste source code
- Building all sections before checking any of them
- Ignoring mobile layout until the end
- Forgetting to document component sources in the report

---

## Completion Checklist

- [ ] Direction document and component plan were read before building
- [ ] Every component's classification was confirmed before use
- [ ] All ADAPT components were stripped and rebuilt for the visual system
- [ ] All REFERENCE ONLY components were rebuilt from scratch
- [ ] Every section was verified on desktop before moving to the next
- [ ] Every section was verified on mobile (375px) before moving to the next
- [ ] No console errors at any section
- [ ] No horizontal overflow at any breakpoint
- [ ] All animations meet the 60fps target
- [ ] Component usage documented in the project report
