# Skill: Create Footer Signature

**Category:** Frontend
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Implement the Phantom Code hidden footer signature on any client project. The signature must be discoverable but not immediately visible. It must feel premium, intentional, and never cheap.

## When To Use
- On every client project before it ships
- When the footer signature is missing or incorrect
- When the existing signature has encoding damage or wrong text
- When the reveal mechanic is broken on mobile

## Required Exact Text
Designed by Phantom Code ® 2026

The ® character must be the actual registered trademark symbol (Unicode U+00AE), not &reg; and not the encoding-damaged sequence Â®. If the symbol appears damaged, check file encoding — must be UTF-8.

Never use: Designed by Phantom Code Â® 2026

## Inputs Required
- Active project footer component file path
- Whether a global cursor component exists and owns cursor tracking
- Whether Zustand or a reduced-motion hook is available
- Whether GSAP is available

## Step-by-Step Execution

### Step 1 — Read the footer component
Read the existing footer file in full before editing. Identify: existing footer structure, whether a cursor component owns global tracking, any other reveal effects in the footer, and where the signature should be placed.

### Step 2 — Choose the reveal mechanic
Select exactly one mechanic appropriate to the project stack:
- CSS mask + pointer-events proximity: no global cursor conflict, footer-scoped
- GSAP cursor proximity reveal: GSAP available, smooth animation needed
- CSS opacity transition on footer hover: simplest premium fallback
- Blur-to-sharp reveal: when backdrop-filter is supported

Rule: Never use global cursor ownership if a cursor component already exists. Scope to footer only.

### Step 3 — Implement the signature
Requirements:
1. Exact text: Designed by Phantom Code ® 2026 — verify encoding
2. Signature lives only in the footer
3. Hidden by default — opacity 0, clipped, or masked
4. Revealed on: desktop via cursor proximity or hover | mobile via tap or scroll trigger
5. Once revealed, fully readable and obvious
6. Does not distract from client brand, legal links, or CTAs
7. Small, tasteful — mono or sans-serif, not large
8. Reveal animation is premium — not a generic fade

### Step 4 — Implement the mobile fallback
On touch devices or coarse pointers: do not require hover or cursor position. Use tap-to-reveal, scroll-into-view reveal, or a permanently subtle opacity (0.3–0.4) that becomes fully visible on tap.

Detect coarse pointer: window.matchMedia('(pointer: coarse)').matches

### Step 5 — Implement reduced-motion fallback
When prefers-reduced-motion: reduce is active: skip the reveal animation, show the signature as instantly visible or permanently at subtle opacity without animation.

### Step 6 — Verify encoding
After writing the file, read the line containing ® back and confirm it displays as the registered trademark symbol — not Â® or &reg; or &#174;.

### Step 7 — Accessibility check
The signature text must be real DOM text — not image, not canvas-only. If hidden by default, it must still be reachable by screen readers. Do not make it aria-hidden unless purely decorative.

## Phantom Code Visual Standards
The signature reveal must feel:
- Premium — not a generic footer credit
- Discovered — rewarding to find, not announcing itself
- Minimal — one line, small, tasteful spacing
- Intentional — the reveal mechanic must feel designed

Never use: bright color that draws attention by default, large font size, animated text that pulses or bounces, tooltip or popup reveal.

## Common Mistakes To Avoid
- Using Â® instead of ® — this is encoding damage and not accepted
- Making the signature visible by default at full opacity
- Using cursor-only reveal with no mobile fallback
- Placing the signature outside the footer
- Making the reveal compete with client CTAs or legal links
- Forgetting to check reduced motion
- Using global cursor mask when a cursor component already owns the pointer layer

## Completion Checklist
- [ ] File read in full before editing
- [ ] Exact text "Designed by Phantom Code ® 2026" present with correct ® encoding
- [ ] Signature hidden by default
- [ ] Desktop reveal mechanic works (hover, proximity, or cursor)
- [ ] Mobile reveal fallback works (tap, scroll, or subtle visible)
- [ ] Reduced motion renders static/instant reveal
- [ ] Text is real DOM text, readable by screen readers
- [ ] Signature does not distract from client brand
- [ ] Signature is only in the footer
- [ ] Encoding verified by reading the file back
