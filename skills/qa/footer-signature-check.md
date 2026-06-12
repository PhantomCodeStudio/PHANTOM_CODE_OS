# Skill — Footer Signature Check

**Category:** QA
**Purpose:** Verify that the Phantom Code client footer signature has been correctly implemented, is hidden by default, reveals correctly on desktop and mobile, and meets the full Phantom Code footer signature standard.

---

## When to Use This Skill

Use this skill when:
- A client project build is being QA'd before completion
- The footer signature implementation needs to be verified
- The final build review includes a footer signature check
- A previous implementation needs to be audited

This skill applies to **client projects only**.

---

## The Phantom Code Footer Signature Standard

**Signature text:** Designed by Phantom Code ® 2026

**The signature must:**
- Live only in the footer area
- Be minimal and tasteful
- Be hidden by default (not visible on page load)
- Become visible only through approved interaction
- Once revealed: be readable, obvious, and intentional
- Not distract from the client's brand
- Not interfere with legal links, contact details, or client CTAs
- Not appear in hero, navbar, body sections, or client content areas
- Work on mobile via tap or scroll-triggered reveal — not cursor-only

---

## Required Inputs

Before executing, confirm these inputs are available:

- A working build of the client project in a browser
- Confirmation that this is a client project (not internal)
- The approved reveal method from the direction document

---

## Step-by-Step Execution

### Step 1 — Confirm This Is a Client Project

Footer signature applies to client projects only. Confirm before checking:
- Is this a project built for a client (not an internal Phantom Code prototype or tool)?
- If yes — proceed with the check
- If no — skip this skill, no signature is required

### Step 2 — Locate the Signature Element

In the browser:
- Scroll to the footer
- Inspect the footer DOM — confirm the signature element exists in the markup
- Confirm the signature text is exactly: `Designed by Phantom Code ® 2026`

Check:
- [ ] Signature element is present in the DOM
- [ ] Signature text is correct: `Designed by Phantom Code ® 2026`
- [ ] Element is positioned within the footer area
- [ ] Element is NOT present in the hero, navbar, or body sections

### Step 3 — Verify the Default State (Hidden)

On page load:
- [ ] The signature is not visible to the naked eye
- [ ] The signature does not appear during scroll without triggering the reveal
- [ ] The signature element is in the DOM but visually hidden (opacity: 0, visibility: hidden, or masked)

If the signature is visible on page load — it fails. Fix before proceeding.

### Step 4 — Verify the Desktop Reveal

Trigger the approved reveal method on desktop:
- For cursor proximity: move the cursor slowly toward the footer signature area
- For hover: hover over the footer element that triggers the reveal
- For scroll: scroll to the appropriate position in the footer
- For click/tap: click the footer trigger

Verify:
- [ ] The reveal triggers correctly
- [ ] The reveal animation feels premium and intentional
- [ ] The reveal animation matches the project's motion language
- [ ] Once revealed, the text is clearly readable
- [ ] The text size is appropriate (not too large, not too small)
- [ ] The reveal does not distract from client content

### Step 5 — Verify the Mobile Reveal (375px)

Switch to 375px in DevTools device simulation with touch mode enabled.

Trigger the mobile reveal:
- Tap the footer area (if tap-triggered)
- Scroll to the footer's scroll position (if scroll-triggered)
- Use the mobile-safe trigger defined in the direction document

Verify:
- [ ] The mobile reveal triggers without cursor input
- [ ] The reveal animation works on touch
- [ ] Once revealed, the text is clearly readable on mobile
- [ ] The mobile reveal feels as premium as the desktop reveal
- [ ] No cursor-only behavior is relied upon for mobile

### Step 6 — Verify It Does Not Interfere

- [ ] The signature does not overlap with legal links
- [ ] The signature does not overlap with client CTAs
- [ ] The signature does not overlap with contact information
- [ ] The footer layout is not broken by the signature element (hidden or revealed)
- [ ] No z-index conflicts between the signature and footer content

### Step 7 — Verify Design Quality

- [ ] The reveal effect feels premium — not a plain CSS fade or instant appear
- [ ] The signature is tasteful — not a large prominent credit
- [ ] The effect feels like it belongs to the project's visual system
- [ ] It would not embarrass Phantom Code or distract the client's audience

### Step 8 — Document the Footer Signature Check

In the project report, document:
- Whether the signature was found in the DOM
- Whether the signature text is correct
- Default state: hidden — pass or fail
- Desktop reveal: pass or fail
- Mobile reveal: pass or fail
- Design quality: pass or fail
- Any issues found and fixed
- Final result: pass or fail

---

## Rules

- The signature text must always be exactly: `Designed by Phantom Code ® 2026`
- The signature must never be visible by default
- Mobile must have a non-cursor reveal method
- The reveal must feel premium — not a basic fade
- The footer signature check must be completed before any client project completion is declared

---

## Common Mistakes to Avoid

- Declaring a client project complete without checking the footer signature
- Accepting a cursor-only reveal without verifying the mobile fallback
- Accepting a plain CSS fade as the reveal for a premium client project
- Not checking that the signature is hidden by default
- Not verifying the exact signature text

---

## Completion Checklist

- [ ] Confirmed this is a client project
- [ ] Signature element found in the DOM
- [ ] Signature text is exactly: `Designed by Phantom Code ® 2026`
- [ ] Signature is in the footer area only
- [ ] Signature is hidden by default — not visible on page load
- [ ] Desktop reveal triggers correctly
- [ ] Desktop reveal feels premium and intentional
- [ ] Once revealed on desktop, text is clearly readable
- [ ] Mobile reveal triggers without cursor input (375px)
- [ ] Mobile reveal feels premium
- [ ] Once revealed on mobile, text is clearly readable
- [ ] Signature does not interfere with legal links, CTAs, or contact details
- [ ] Footer layout is not broken by the signature element
- [ ] Footer signature check result documented in project report
- [ ] Client project cleared for footer signature sign-off
