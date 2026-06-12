# Skill: Create Scroll Animation

**Category:** Motion
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Build or adapt a GSAP ScrollTrigger animation for any Phantom Code section. The animation must be scoped, safe, and never destroy triggers owned by other components.

## When To Use
- When adding a scroll-driven animation to any section
- When adapting an Awwwards scroll animation reference (S-29, S-04, or similar)
- When an existing scroll animation is broken or using broad global cleanup
- When pinning, scrubbing, or reveal effects are needed

## Inputs Required
- Target component file path
- Whether Lenis is the active scroll provider
- Whether other components in the page use ScrollTrigger
- GSAP version (must be 3.13+ for free plugin access)
- Mobile and reduced-motion fallback requirements

## Step-by-Step Execution

### Step 1 — Read all relevant files
Read in full before editing:
- Target component file
- hooks/useLenis.ts (to confirm Lenis bridge and single instance)
- Any sibling component that also uses ScrollTrigger
- globals.css (for any CSS that affects the scroll layout)

### Step 2 — Confirm ScrollTrigger ownership rules
Every component must own only its own triggers. Rules:
- Never call ScrollTrigger.getAll().forEach(t => t.kill()) — this destroys all triggers globally
- Always store trigger references: const st = ScrollTrigger.create({...}) then st.kill() on cleanup
- Or wrap all GSAP work in gsap.context(() => { ... }, scopeRef) and return ctx.revert()
- Never create a second Lenis instance — use the existing LenisProvider

### Step 3 — Design the animation
Choose an approach that matches the section content and project visual style:
- Reveal on enter: opacity + Y translate, staggered children
- Pinned scroll: ScrollTrigger pin:true with scrub
- Clip-path reveal: hard geometric reveal synced to scroll progress
- Image mask reveal: mask-size or clip-path driven by scrub

Rule: At 375px, do not use heavy pinned sections. Simplify or remove the pin. Use non-pinned reveal instead.

### Step 4 — Implement with scoped cleanup
Preferred pattern (multiple triggers):
  const ctx = gsap.context(() => { ... }, sectionRef)
  return () => ctx.revert()

Preferred pattern (single trigger):
  const st = ScrollTrigger.create({ ... })
  return () => st.kill()

Do not mix both patterns in the same component.

### Step 5 — Connect to Lenis
Do not create a new Lenis instance. Do not call lenis.destroy() inside a section component. Use the existing useLenis hook or LenisProvider. ScrollTrigger.update() is called by the Lenis bridge — do not call it again manually.

### Step 6 — Implement reduced-motion fallback
When reducedMotion is true: disable scrub, disable pin, show the final state of all animated elements immediately. Use duration: 0.001 or skip GSAP entirely and set final CSS state directly.

### Step 7 — Implement mobile fallback
At 375px and 768px: remove pins, reduce stagger duration, simplify clip-path to a single reveal, avoid scroll-jacked wipes. Test that the section is readable without scrolling past it.

### Step 8 — Verify cleanup
Unmount and remount the component in React DevTools (or navigate away and back). Confirm: no orphaned ScrollTrigger instances remain, no console errors on unmount, the page scroll continues working normally after the component unmounts.

## Phantom Code Visual Standards
Scroll animations must feel:
- Intentional — triggered at the right scroll position, not too early or too late
- Controlled — not too fast, not too slow, 60fps on desktop
- Premium — easing must be power3.out or custom — never linear or bouncy
- Additive — they enhance the content, they do not replace it

Never use: infinite scroll animations, animations that loop without user action, animations that make content unreadable during play, scroll-jacking that fights Lenis.

## Common Mistakes To Avoid
- Using ScrollTrigger.getAll().forEach(t => t.kill()) — kills all triggers globally
- Not storing trigger references — creates memory leaks and uncleanable triggers
- Creating a second Lenis instance — breaks the smooth scroll for the entire page
- Heavy pins on mobile — causes scroll jank and layout issues
- Not testing with Lenis active — triggers may fire at wrong scroll positions without the bridge
- Forgetting reduced motion — scroll animations can be disorienting for motion-sensitive users

## Completion Checklist
- [ ] All relevant files read in full before editing
- [ ] No ScrollTrigger.getAll().kill() anywhere in the component
- [ ] Triggers are scoped — only component-owned triggers are killed on cleanup
- [ ] gsap.context() or stored trigger reference used for cleanup
- [ ] No second Lenis instance created
- [ ] Reduced motion disables animation and shows final state
- [ ] Mobile fallback removes or simplifies pin at 375px
- [ ] Cleanup verified — no orphaned triggers after unmount
- [ ] 60fps verified on desktop
- [ ] No false completion declared
