# Skill — Mobile Layout Review

**Category:** QA
**Purpose:** Execute a focused mobile-specific layout review on a Phantom Code build. Verifies the build is fully functional, readable, and premium at 375px before declaring mobile complete.

---

## When to Use This Skill

Use this skill when:
- A build requires a dedicated mobile QA pass
- Mobile issues have been flagged and need to be verified after fixes
- The responsive pass has been completed and mobile needs a final sign-off
- The final build review requires the mobile section to be checked independently

---

## Required Inputs

Before executing, confirm these inputs are available:

- A working build accessible in a browser (localhost or deployed)
- DevTools for device simulation
- The approved typography direction
- The approved layout plan (to confirm which sections exist and in what order)

---

## Step-by-Step Execution

### Step 1 — Open at 375px

Open the build in a browser. In DevTools:
- Open Device Toolbar (Responsive mode)
- Set width to 375px (iPhone SE baseline — the minimum required)
- Set device to touch simulation

This is the minimum viable mobile experience. If it works here, it works at all larger mobile sizes.

### Step 2 — Section-by-Section Layout Check

Go through every section from top to bottom:

**Preloader / Loader:**
- [ ] Loader is full-screen at 375px
- [ ] Loading element is centered and readable
- [ ] Loader exits correctly on mobile

**Hero:**
- [ ] Hero is full-screen (100svh preferred over 100vh for mobile browsers)
- [ ] Hero text is readable — not truncated, not too small
- [ ] Hero CTA is reachable and has minimum 44px tap target
- [ ] Background image/video is not stretched or mispositioned
- [ ] No horizontal overflow

**Navigation:**
- [ ] Mobile navigation opens correctly
- [ ] All navigation links are reachable
- [ ] Navigation closes correctly
- [ ] Navigation does not interfere with page content when open
- [ ] Hamburger or mobile nav trigger has minimum 44px tap target

**All Content Sections (services, portfolio, etc.):**
- [ ] Content stacks correctly in single-column layout where expected
- [ ] Text is readable without pinching or zooming
- [ ] Images are correctly sized and do not overflow
- [ ] Cards or grid items reflow correctly
- [ ] No content is clipped or hidden unexpectedly

**Contact / CTA Section:**
- [ ] Form fields are reachable and have sufficient tap target size
- [ ] CTA button has minimum 44px tap target
- [ ] No input elements are hidden behind the mobile keyboard

**Footer:**
- [ ] Footer content stacks correctly
- [ ] Legal links are readable and reachable
- [ ] Footer signature reveal works via tap or scroll (client projects only)
- [ ] Once revealed, signature text is readable

### Step 3 — Typography Check at 375px

- [ ] All headings are readable at mobile scale
- [ ] Body text is readable (minimum 14px, ideally 16px+)
- [ ] No text is truncated or cut off
- [ ] Line lengths are appropriate (not too wide, not too narrow)
- [ ] No text overlaps with other elements

### Step 4 — Tap Target Check

- [ ] All links have minimum 44px tap target
- [ ] All buttons have minimum 44px tap target
- [ ] Navigation triggers have minimum 44px tap target
- [ ] Interactive elements are not so close together that they are hard to tap accurately

### Step 5 — Overflow Check

- [ ] Drag the page left and right — there must be no horizontal scroll
- [ ] No section causes the viewport to be wider than 375px
- [ ] No fixed-position elements cause overflow

### Step 6 — Animation Check on Mobile

- [ ] Scroll animations trigger correctly on touch scroll
- [ ] No animations cause layout shift
- [ ] Complex animations are simplified appropriately for mobile performance
- [ ] `prefers-reduced-motion` is respected where applicable

### Step 7 — Console Check on Mobile

In DevTools console with 375px active:
- [ ] Zero JavaScript errors
- [ ] Zero 404 errors
- [ ] No mobile-specific warnings

### Step 8 — Document the Mobile Review

In the project report, document:
- Which sections were reviewed
- Which issues were found
- What was fixed
- Final pass/fail status

---

## Rules

- Mobile review must be completed at 375px as the baseline
- Tap targets must be minimum 44px — no exceptions
- No horizontal overflow is permitted
- Footer signature must have a non-cursor reveal for mobile (client projects only)
- Mobile review must be documented in the project report

---

## Common Mistakes to Avoid

- Reviewing mobile at 768px or 414px and calling 375px done
- Forgetting to check the navigation on mobile
- Missing hidden horizontal overflow that only appears at exactly 375px
- Forgetting to check the footer signature mobile reveal
- Declaring mobile pass without checking the console on mobile

---

## Completion Checklist

- [ ] Tested at exactly 375px with touch simulation active
- [ ] All sections checked top to bottom
- [ ] Preloader / loader tested on mobile
- [ ] Hero tested on mobile
- [ ] Navigation tested on mobile
- [ ] All content sections tested on mobile
- [ ] Footer tested on mobile
- [ ] Footer signature mobile reveal tested (client projects only)
- [ ] Typography readable at 375px
- [ ] All tap targets minimum 44px
- [ ] No horizontal overflow
- [ ] Animations work on touch scroll
- [ ] Zero console errors at 375px
- [ ] Mobile review documented in project report
- [ ] Mobile pass confirmed
