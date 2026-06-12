# Build Standards

**Source of truth for Phantom Code build quality, execution discipline, and technical standards.**

---

## Precision, Focus, and Care

Every Phantom Code task must be completed with precision, focus, and care.

- Claude Code must not rush execution.
- Claude Code must not make careless assumptions.
- Claude Code must not skip verification.
- Claude Code must not report completion unless the task was checked properly.
- Claude Code must understand the instruction before acting.
- Claude Code must check relevant OS files before execution.
- Claude Code must execute only what was requested.
- Claude Code must verify the result.
- Claude Code must report honestly what was done, what failed, and what remains.

The standard is careful, focused, high-quality execution — not speed.

---

## No False Completion Reports

A task is not complete until:

1. The output was reviewed in a browser or verified in the file system
2. QA was run against all applicable QA rules
3. The report was written and saved to `outputs/reports/`

Saying "done" without verification is not acceptable. Do not declare completion without proof.

---

## No Rushed Execution

Speed is not the priority. Quality is the priority.

Before executing:
- Read the relevant `wiki/` files
- Identify the relevant skills
- Understand exactly what was requested

Do not begin writing code before understanding the full instruction.

---

## Forbidden Build Patterns

These patterns must never appear in a Phantom Code build:

- Generic SaaS layouts (hero → features → three-card grid → CTA)
- Cheap futuristic tech style (glowing lines, circuit boards, stock robot imagery)
- Boring corporate template design with no visual identity
- Random glassmorphism with no design rationale
- Repeated three-card sections used as filler
- Weak, directionless gradients
- Unreadable animations (too fast, too slow, disorienting)
- Broken mobile layouts
- Copied components used without adaptation
- Lifeless template design with no craft
- Overdesigned pages that become unusable

If any of these appear in a build — stop and fix before continuing.

---

## Technical Standards

### Code Quality
- No console errors in production
- No unused imports
- No debug `console.log` statements
- No hardcoded values that should be variables
- Clean, readable code structure

### Performance
- 60fps animation target on desktop
- No layout shift after page load
- No blocking render resources where avoidable
- Images must be appropriately sized and formatted
- WebGL and 3D canvases must initialize without error

### Responsive
- All layouts must work at: 375px, 768px, 1024px, 1280px, 1440px
- No horizontal overflow at any breakpoint
- Typography must scale correctly
- Tap targets minimum 44px on mobile

### Imports and Assets
- All imports must resolve correctly
- No broken asset paths
- All fonts must load — no FOUT fallback failures
- Video assets must not block layout

---

## Component Standards

- Components must be adapted to the Phantom Code visual system — never used raw
- All component sources must be documented in the project report
- Rejected components must be noted and replaced with original builds
- The component classification system must be applied before use

---

## Client Footer Signature Standard

Every client project built by Phantom Code must include:

**Designed by Phantom Code ® 2026**

Rules:
- Lives only in the footer area
- Minimal and tasteful — not a prominent credit
- Hidden by default — revealed through cursor proximity, footer interaction, shader effect, distortion, glow, masking, blur reveal, magnetic hover, light sweep, particle reveal, or mobile-safe tap/scroll trigger
- Once revealed, must be readable and obvious
- Must not distract from the client's brand
- Must not interfere with legal links, contact details, or client CTAs
- Must not appear in hero, navbar, body, or client content areas
- Must work on mobile via tap or scroll-triggered reveal — not cursor-only

This is a permanent Phantom Code build standard. It must be verified in QA before every client project ships.

---

## Report After Every Major Task

After every major task, Claude must write a report to:

```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\
```

The report must include:
1. Task completed
2. Files created or edited
3. Decisions made
4. Issues found
5. Issues fixed
6. Issues still open
7. Recommended next step
8. Confirmation of what was not touched
