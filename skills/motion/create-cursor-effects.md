# Skill: Create Cursor Effects

**Category:** Motion
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Build or adapt cursor effects for Phantom Code projects. Cursor effects must be scoped correctly — global effects own the pointer layer, scoped effects operate only within their element boundary. Never create two competing cursor owners.

## When To Use
- When implementing a global custom cursor for a project
- When adding a scoped cursor effect to a specific section or element (e.g. footer mask reveal)
- When adapting an Awwwards cursor reference (M-03, M-14, or similar)
- When the existing cursor is broken, conflicting, or missing mobile fallback

## Inputs Required
- Whether a global cursor component already exists (e.g. components/ui/Cursor.tsx)
- The scope of the new effect: global or element-scoped
- Whether the project uses body { cursor: none; }
- Whether GSAP or canvas is required
- Mobile and reduced-motion fallback requirements

## Step-by-Step Execution

### Step 1 — Read all relevant files
Read in full before editing:
- Existing cursor component (if any)
- app/layout.tsx (to confirm cursor component mount point)
- globals.css (to confirm cursor:none on body)
- useReducedMotion hook
- The target element component if this is a scoped effect

### Step 2 — Confirm cursor ownership
Only one component may own the global cursor at a time. Before building:
- If a global cursor exists: do not create a second global cursor. Build a scoped effect that operates within its own element boundary only.
- If no global cursor exists: the new component becomes the global owner. Set body { cursor: none; } and manage pointer visibility entirely.

### Step 3 — Choose the implementation approach
For global cursor:
- DOM-based dot/ring: simplest, lowest GPU cost, works with CSS transitions
- Canvas trail: higher visual impact, requires rAF loop, must pause when tab is hidden
- GSAP quickSetter: smooth, low overhead, recommended for magnetic or spring cursor

For scoped cursor effect (e.g. footer mask):
- CSS mask on hover: no JS required for simple reveals
- React pointer state (onPointerMove, onPointerEnter, onPointerLeave): lightweight
- GSAP quickTo for smooth position tracking within the element

### Step 4 — Implement coarse pointer fallback
On touch/mobile devices: disable all custom cursor behavior. Never require hover or cursor position on touch devices.

Detection:
  const isCoarse = window.matchMedia('(pointer: coarse)').matches

On coarse pointer: hide the custom cursor, restore default browser cursor, use tap-triggered alternatives for any hover-dependent reveals.

### Step 5 — Implement reduced-motion fallback
When reducedMotion is true: disable spring animations, trail effects, and continuous motion. Render a static minimal dot or no custom cursor at all.

### Step 6 — Implement tab-visibility pause (for canvas/rAF cursors)
If using requestAnimationFrame: pause the loop when the tab is hidden.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf)
    else raf = requestAnimationFrame(loop)
  })

### Step 7 — Verify link and form affordance
With cursor:none active: links and form inputs must still feel interactive. Add focus-visible styles. Do not remove all pointer affordances from interactive elements.

### Step 8 — Verify cleanup
On component unmount: cancel rAF loops, remove event listeners, kill GSAP quickSetters or tweens.

## Phantom Code Visual Standards
Cursor effects must feel:
- Expressive — adds character without being distracting
- Responsive — follows the pointer without lag or jitter
- Scoped — does not bleed outside its intended area
- Accessible — links and forms remain discoverable

Never use: cursors that completely obscure interactive elements, cursors that loop animations independent of user movement, cursor effects that fight the page scroll, effects that are louder than the content they accompany.

## Common Mistakes To Avoid
- Creating a second global cursor when one already exists
- Not providing a coarse pointer fallback — cursor effects break on touch
- Not pausing rAF loops when the tab is hidden — burns battery unnecessarily
- Forgetting to remove event listeners on unmount — memory leak
- Making cursor effects that obscure links or form inputs
- Not testing with reduced motion active
- Using cursor:none on body without restoring it for form inputs

## Completion Checklist
- [ ] All relevant files read in full before editing
- [ ] Cursor ownership confirmed — no competing global cursors
- [ ] Coarse pointer fallback implemented
- [ ] Reduced motion fallback implemented
- [ ] Tab-visibility pause implemented (if rAF loop used)
- [ ] Link and form affordance verified with cursor:none active
- [ ] All event listeners removed on unmount
- [ ] rAF loops cancelled on unmount
- [ ] No false completion declared
