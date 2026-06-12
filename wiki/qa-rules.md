# QA Rules

**Source of truth for Phantom Code quality assurance standards. Run QA before every completion declaration.**

---

## Core Rule

Claude Code must not report a task as complete unless QA has been run. Declaring completion without verification is a false completion report. False completion reports are not permitted.

---

## Desktop Review

- Open the build in a browser at standard desktop width (1280px minimum)
- Check that all sections render correctly
- Check that all text is readable
- Check that all images and assets load
- Check that all hover states and interactions work
- Check that no elements are clipped, overflowing, or misaligned
- Check that animations play correctly and do not jank

---

## Mobile Review

- Open the build at 375px width (iPhone SE baseline)
- Check that all sections stack and reflow correctly
- Check that text remains readable at mobile scale
- Check that tap targets are large enough (minimum 44px)
- Check that no elements overflow horizontally
- Check that animations are performant or appropriately simplified for mobile
- Check that the footer signature reveal works via tap or scroll (not cursor-only)

---

## Responsive Review

- Test at: 375px, 768px, 1024px, 1280px, 1440px
- Check that no breakpoint produces broken layout
- Check that images do not stretch or distort at any width
- Check that typography scales correctly across breakpoints
- Check that navigation is usable at all sizes

---

## Animation Review

- All animations must play at 60fps on desktop
- No layout shift during animation
- No elements jumping position after page load
- No animation that starts before its trigger condition
- GSAP animations: check that timelines are disposed correctly
- CSS animations: check that keyframes do not cause reflow
- Check that reduced motion preference is respected where applicable

---

## Import and Build Error Review

- Open the browser console — zero errors permitted before completion
- Check for 404s on assets, scripts, and stylesheets
- Check for React/framework warnings that indicate broken logic
- Check that all imports resolve correctly
- Run the build command and verify it completes without errors
- Check that no `console.log` debug statements remain in production code

---

## Overflow Review

- Check every section for horizontal overflow
- Check every section for unwanted vertical overflow
- Check fixed-position elements for z-index conflicts
- Check that modals, drawers, and overlays clip correctly
- Check that sticky elements do not create scroll issues

---

## Asset Loading Review

- Check that all images display correctly
- Check that no images are broken (alt text visible instead of image)
- Check that video assets autoplay where intended and do not block layout
- Check that font files load (no FOUT or missing glyph fallbacks)
- Check that any 3D assets or WebGL canvases initialize correctly

---

## Design Quality Review

Before declaring complete, ask:

- Does this feel premium?
- Does this feel designed, not assembled?
- Is there anything that looks cheap, rushed, or generic?
- Is the typography set correctly at all sizes?
- Is the visual hierarchy clear?
- Does the motion feel intentional?
- Would this pass Awwwards review at the design level?

If the answer to any of these is no — fix it before declaring complete.

---

## Footer Signature Check (Client Projects Only)

For all client projects, verify:

- The Phantom Code footer signature is present: **Designed by Phantom Code ® 2026**
- It lives only in the footer area
- It is not visible by default — it requires cursor proximity, interaction, or mobile-safe trigger
- Once revealed, it is readable and obvious
- It does not distract from the client's brand
- It does not interfere with legal links, contact details, or client CTAs
- The reveal effect is premium, minimal, and intentional
- The mobile version uses tap or scroll-triggered reveal, not cursor-only

---

## QA Sign-Off

A task may only be declared complete when all applicable QA items above have been checked and passed. The QA result must be noted in the task report.
