# Skill — Final Build Review

**Category:** QA
**Purpose:** Execute the complete final QA review on a Phantom Code build before any completion is declared. Covers desktop, mobile, responsive, animation, imports, overflow, assets, design quality, and footer signature.

---

## When to Use This Skill

Use this skill when:
- A build has been completed and is ready for QA sign-off
- A build task is about to be declared complete
- A client delivery is being prepared

This skill must be run before any completion is declared. Declaring completion without running this skill is a false completion report.

---

## Required Inputs

Before executing, confirm these inputs are available:

- A working build accessible in a browser (localhost or deployed)
- The approved direction document (to compare the build against the approved design)
- The asset index
- DevTools available for console and performance checking

---

## Step-by-Step Execution

### Step 1 — Desktop Review

Open the build in a browser at 1280px minimum desktop width.

- [ ] All sections render correctly
- [ ] All text is readable
- [ ] All images and assets load (no broken images)
- [ ] All hover states and interactions work
- [ ] No elements are clipped, overflowing, or misaligned
- [ ] Animations play correctly and do not jank
- [ ] Visual hierarchy is clear in every section

### Step 2 — Console Review

Open browser DevTools console. This must pass before any other check matters.

- [ ] Zero JavaScript errors
- [ ] Zero 404 errors for assets, scripts, or stylesheets
- [ ] Zero React/framework warnings indicating broken logic
- [ ] No debug `console.log` statements visible in production
- [ ] Build command completes without errors

If the console has errors — stop. Fix all errors before continuing the QA.

### Step 3 — Mobile Review (375px)

Open the build at 375px width in DevTools device simulation.

- [ ] All sections stack and reflow correctly
- [ ] Text is readable at mobile scale without pinching or zooming
- [ ] Tap targets are minimum 44px
- [ ] No horizontal overflow
- [ ] Animations are performant or appropriately simplified
- [ ] Navigation is usable on mobile
- [ ] Footer signature reveal works via tap or scroll (not cursor-only) — client projects only

### Step 4 — Full Responsive Review

Test at all five required breakpoints: 375px, 768px, 1024px, 1280px, 1440px.

- [ ] No breakpoint produces broken layout
- [ ] Images do not stretch or distort at any width
- [ ] Typography scales correctly across all breakpoints
- [ ] Navigation is usable at all sizes
- [ ] No horizontal overflow at any breakpoint

### Step 5 — Animation Review

- [ ] All animations play at 60fps on desktop (verify in DevTools Performance panel)
- [ ] No layout shift during animation
- [ ] No elements jumping position after page load
- [ ] No animation starts before its trigger condition
- [ ] GSAP animations: timelines are disposed correctly on unmount
- [ ] CSS animations: keyframes do not cause reflow
- [ ] `prefers-reduced-motion` is respected where applicable

### Step 6 — Asset Review

- [ ] All images display correctly
- [ ] No broken images (no alt text visible instead of image)
- [ ] Video assets autoplay where intended and do not block layout
- [ ] Font files load correctly (no missing glyphs or fallback failures)
- [ ] Any 3D assets or WebGL canvases initialize correctly

### Step 7 — Overflow Review

- [ ] Every section checked for horizontal overflow
- [ ] Every section checked for unwanted vertical overflow
- [ ] Fixed-position elements checked for z-index conflicts
- [ ] Modals, drawers, and overlays clip correctly
- [ ] Sticky elements do not create scroll issues

### Step 8 — Design Quality Review

Ask these questions before declaring complete:

- [ ] Does this feel premium?
- [ ] Does this feel designed, not assembled?
- [ ] Is there anything that looks cheap, rushed, or generic?
- [ ] Is typography set correctly at all sizes?
- [ ] Is the visual hierarchy clear?
- [ ] Does the motion feel intentional?
- [ ] Would this pass Awwwards review at the design level?

If the answer to any of these is no — fix before declaring complete.

### Step 9 — Footer Signature Review (Client Projects Only)

- [ ] Signature text is present: `Designed by Phantom Code ® 2026`
- [ ] Lives only in the footer area
- [ ] Not visible on page load
- [ ] Desktop reveal works correctly
- [ ] Mobile reveal works without cursor interaction
- [ ] Once revealed, text is readable and obvious
- [ ] Does not distract from client's brand
- [ ] Does not interfere with legal links, CTAs, or contact details
- [ ] Reveal effect is premium and intentional

### Step 10 — Write the QA Report

After all checks are complete, write the QA result to the project report:
- Which checks passed
- Which checks failed
- What was fixed during QA
- Final pass/fail status
- Completion declared only if all applicable checks passed

---

## Rules

- Completion must not be declared until all applicable checks have been run
- Console errors must be zero — no exceptions
- Design quality review is mandatory — do not skip it
- Footer signature must be verified on all client projects
- QA result must be documented in the project report

---

## Common Mistakes to Avoid

- Declaring completion before running QA
- Skipping the console check
- Testing only desktop and declaring mobile done
- Skipping the design quality review
- Forgetting to verify the footer signature on client projects
- Saying "QA done" without writing the result to the project report

---

## Completion Checklist

- [ ] Desktop review passed
- [ ] Console review passed (zero errors)
- [ ] Mobile review passed (375px)
- [ ] Full responsive review passed (5 breakpoints)
- [ ] Animation review passed (60fps)
- [ ] Asset review passed (all assets loading)
- [ ] Overflow review passed (no horizontal overflow)
- [ ] Design quality review passed (premium, designed, Awwwards-level)
- [ ] Footer signature review passed (client projects only)
- [ ] QA result written to the project report
- [ ] Completion declared with QA evidence
