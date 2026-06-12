# Skill — Create Homepage Layout

**Category:** Design
**Purpose:** Define the section structure, visual hierarchy, and content layout for a Phantom Code homepage before any code is written. Ensures the layout reflects the approved visual direction and meets the Phantom Code design standard.

---

## When to Use This Skill

Use this skill when:
- Starting a homepage build for a client project
- The homepage layout needs to be planned before coding begins
- A homepage audit reveals structural problems that need a redesign
- The layout lacks visual identity or feels assembled rather than designed

Do not begin coding a homepage without completing this skill first.

---

## Required Inputs

Before executing, confirm these inputs are available:

- Approved master design (core style, support style, accent)
- Client brief with section requirements
- Copy or copy placeholders for each section
- Typography direction
- Motion language

If any of these are missing — stop. Request them before proceeding.

---

## Step-by-Step Execution

### Step 1 — Read the Approved Design Direction

Read the project's master design document. Confirm:
- Core visual style
- Support visual style
- Rare-use accent and its usage limit
- Motion language
- Typography direction

Do not proceed without confirmed design direction.

### Step 2 — Define the Section Architecture

Map the homepage sections in order. For each section, define:
- Section name
- Purpose (what it communicates)
- Visual approach (which style family governs this section)
- Content type (hero, narrative, services, portfolio, testimonials, CTA, footer)
- Motion behavior (scroll trigger, entrance animation, interactive element)

Typical Phantom Code homepage structure (adapt per brief — do not follow blindly):
1. Preloader / Loading screen
2. Hero — full screen, immersive, cinematic
3. Identity / Brand statement
4. Services or capabilities
5. Selected work or portfolio
6. Social proof or clients
7. Contact or CTA
8. Footer (with client signature if applicable)

Do not default to generic SaaS structure. The layout must serve the approved visual direction.

### Step 3 — Define Visual Hierarchy

For each section, define:
- Primary visual element (what the eye lands on first)
- Secondary content (supporting text, imagery, subheadings)
- Motion entry (how content enters the viewport)
- White space and breathing room

The layout must have clear hierarchy. Every section must have a reason.

### Step 4 — Define Placeholder Regions

For each section, name the placeholder regions using the visual direction:
- `HERO_CINEMATIC_PLACEHOLDER`
- `SERVICES_SECTION_PLACEHOLDER`
- `PORTFOLIO_GRID_PLACEHOLDER`

Document what each placeholder becomes and which assets are needed.

### Step 5 — Identify Component Sources

For each section, identify:
- Which components will be built from scratch
- Which downloaded components will be adapted (note: they must be adapted — never used raw)
- Which Awwwards techniques will be referenced (reference only — build your own implementation)

### Step 6 — Document the Layout Decision

Write the complete layout plan to the project report. Include:
- Section list in order
- Visual approach per section
- Component source per section
- Asset requirements
- Motion behavior per section

---

## Rules

- Layouts must never default to generic SaaS structure
- Every section must have a visual purpose — no filler sections
- Motion must be intentional, not decorative
- Typography must scale correctly at all breakpoints
- Mobile layout must be defined alongside desktop — not as an afterthought
- Layout decisions must be documented before code is written

---

## Phantom Code Visual Standard

Every homepage layout created by this skill must produce work that is:

- **Premium** — quality that justifies the investment
- **Sharp** — precise, intentional, nothing accidental
- **Modern** — current without being trendy
- **Immersive** — pulls the user into the experience
- **Cinematic** — composed, directed, atmospheric
- **Surreal** — unexpected in a controlled way
- **Magical** — delightful moments, earned transitions
- **Spiritually resonant** — meaning beyond the surface
- **Artistically unique** — never derivative, always distinctive
- **High-level** — refined execution across every layer
- **Highly engaging** — drives attention, interaction, and return
- **Culturally aware** — understands context and audience
- **Technically clean** — no console errors, no layout breaks, no dead code
- **Experimental but controlled** — risk is taken deliberately, not recklessly

---

## Common Mistakes to Avoid

- Beginning with a generic hero → three cards → CTA structure
- Adding sections without knowing what they communicate
- Ignoring mobile layout during planning
- Planning sections that require assets that do not exist yet
- Choosing components without checking the classification system
- Writing code before the layout plan is documented

---

## Completion Checklist

- [ ] Approved design direction was read before planning began
- [ ] Section architecture was defined and documented
- [ ] Each section has a defined visual purpose
- [ ] Each section has a defined motion behavior
- [ ] Placeholder regions are named and documented
- [ ] Component sources are identified (scratch / adapt / reference)
- [ ] Mobile layout was considered for every section
- [ ] Layout plan was written to the project report
- [ ] No code was written during this skill execution
