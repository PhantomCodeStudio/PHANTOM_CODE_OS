# Skill — Visual Quality Review

**Category:** QA
**Purpose:** Evaluate the design quality of a Phantom Code build against the approved direction and the 14-quality Phantom Code standard. Identifies anything that looks cheap, generic, rushed, or below the Awwwards quality benchmark.

---

## When to Use This Skill

Use this skill when:
- A build is functionally complete and needs its design quality verified
- The final build review requires a design quality assessment
- A visual audit has been requested
- A section or page feels off and needs a structured quality diagnosis

---

## Required Inputs

Before executing, confirm these inputs are available:

- A working build accessible in a browser (localhost or deployed)
- The approved direction document (to compare against what was built)
- The Awwwards quality benchmark from the direction document

---

## The Phantom Code Visual Standard

Every Phantom Code build must feel:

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

## Step-by-Step Execution

### Step 1 — Compare the Build Against the Approved Direction

Read the approved direction document. Then open the build.

For each section, ask:
- Does this match the core visual style?
- Does the support style appear in the right proportion?
- Is the rare-use accent limited to its approved locations?
- Does the motion match the approved motion language?
- Does the typography match the approved direction?

If any section deviates from the approved direction without a documented reason — flag it.

### Step 2 — The 14-Quality Assessment

Go through the Phantom Code visual standard quality by quality:

**Premium:**
- [ ] Does this feel like it cost something? Does the quality justify the investment?
- If no: identify what looks cheap and why

**Sharp:**
- [ ] Is every design decision intentional? Is there anything accidental or careless?
- If no: identify the careless elements

**Modern:**
- [ ] Does this feel current without being trendy or clichéd?
- If no: identify what feels dated or trend-chasing

**Immersive:**
- [ ] Does the experience pull the user in? Does it hold attention from the first scroll?
- If no: identify where the experience loses the user

**Cinematic:**
- [ ] Is the composition directed? Does it feel like someone made creative decisions?
- If no: identify sections that feel undirected or assembled

**Surreal:**
- [ ] Is there at least one moment of unexpected visual delight — controlled and intentional?
- If no: identify where the experience is flat or predictable

**Magical:**
- [ ] Are there earned transition moments? Is there at least one "wow" interaction?
- If no: identify where magic could be added (and confirm it is warranted)

**Spiritually resonant:**
- [ ] Does the work communicate something beyond the surface? Is there meaning in the design?
- If no: identify where the design is hollow

**Artistically unique:**
- [ ] Does this look like something only Phantom Code would build? Is it distinctive?
- If no: identify what looks derivative or generic

**High-level:**
- [ ] Is every layer refined — spacing, typography, color, motion, interaction?
- If no: identify the unrefined layers

**Highly engaging:**
- [ ] Does it drive attention, interaction, and return? Is there a reason to keep scrolling?
- If no: identify what is failing to hold attention

**Culturally aware:**
- [ ] Is the design appropriate for its audience and cultural context?
- If no: identify any tone or visual mismatches

**Technically clean:**
- [ ] Zero console errors. No layout breaks. No dead code.
- If no: this blocks completion — fix before any quality review matters

**Experimental but controlled:**
- [ ] Is creative risk present? Is it deliberate, not reckless?
- If no: identify where the design plays it too safe OR where it goes too far

### Step 3 — Forbidden Direction Check

Check that none of the following are present:

- [ ] No generic SaaS layouts (hero → three-card grid → CTA)
- [ ] No cheap futuristic tech style (glowing lines, circuit boards, stock robot imagery)
- [ ] No boring corporate template design
- [ ] No random glassmorphism with no purpose
- [ ] No repeated three-card sections used as filler
- [ ] No weak directionless gradients
- [ ] No unreadable animations
- [ ] No broken mobile layouts
- [ ] No copied components used without adaptation
- [ ] No lifeless template design
- [ ] No overdesigned pages that become unusable

If any of these are present — stop and fix before declaring quality QA passed.

### Step 4 — Awwwards Benchmark Check

Refer to the Awwwards benchmark from the direction document. Ask:

- [ ] Would this page be competitive for Awwwards consideration?
- [ ] Is the quality of the best section as good as the Awwwards reference sites?
- [ ] Is there any section that drops below the benchmark significantly?

If a section is below the benchmark — flag it and recommend what would bring it up.

### Step 5 — Document the Visual Quality Review

In the project report, document:
- Each quality check result (pass / flag)
- What was flagged and why
- What was fixed during the review
- Final visual quality verdict

---

## Rules

- All 14 quality checks must be assessed — not skipped
- Any forbidden direction found must be fixed before QA passes
- Awwwards benchmark must be referenced — not assumed
- Visual quality review must be documented in the project report
- Completion must not be declared if any quality check is flagged as fail

---

## Common Mistakes to Avoid

- Assuming quality is fine without reviewing it
- Skipping the forbidden direction check
- Passing quality review without comparing against the approved direction
- Not documenting the quality review result in the project report
- Declaring quality pass when only some of the 14 qualities were assessed

---

## Completion Checklist

- [ ] Build compared against the approved direction document
- [ ] All 14 quality checks assessed
- [ ] Forbidden direction check completed
- [ ] Awwwards benchmark referenced and assessed
- [ ] All flagged items either fixed or documented as accepted risks
- [ ] Visual quality review result written to project report
- [ ] Visual quality confirmed as pass before completion declared
