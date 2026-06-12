# Skill: Create Loader

**Category:** Motion
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Build or adapt a Phantom Code page loader. The loader is the first thing the user sees — it must be cinematic, fast, and set the tone. It must never block the page permanently or create duplicate load state.

## When To Use
- When a project needs a new loader component
- When adapting an Awwwards loader reference (H-18 or similar)
- When the existing loader is broken, too slow, or visually misaligned with the project design
- When loading state management needs to be connected to the main page render

## Inputs Required
- Active project loader file path (e.g. components/loader/LoadingScreen.tsx)
- Active project store file (Zustand or equivalent)
- Whether GSAP is available
- The visual style selection for the project (from Master Design)
- Whether R3F/Three.js scene must be coordinated with the loader

## Step-by-Step Execution

### Step 1 — Read all relevant files
Read in full before editing:
- Existing loader component
- Zustand store (loading state)
- app/page.tsx (to understand when loading state clears)
- globals.css (for body.loading and overflow rules)
- useReducedMotion hook

### Step 2 — Confirm loading state ownership
The loader must read from and write to one single loading state source. In a Zustand project: useStore((s) => s.loading) and setLoading(false). Do not create a second loading state. Do not use local useState if a global store already owns loading.

### Step 3 — Design the reveal mechanic
Choose a reveal that matches the project visual style:
- Clip-path slit expansion (H-18 reference): hard geometric reveal, cinematic, Phantom Code brand
- Fade and scale: simplest, lowest risk
- Horizontal bar wipe: controlled, editorial
- Counter + expand: number counts up while bars expand

Rule: The loader must clear within 3 seconds on a normal connection. Never create a loader that waits indefinitely.

### Step 4 — Implement with GSAP (if available)
- Use gsap.context() for all GSAP work inside the loader
- Return ctx.revert() on cleanup
- Do not call ScrollTrigger inside the loader
- Call setLoading(false) from the GSAP onComplete callback, not from useEffect cleanup
- Coordinate with R3F scene: do not unmount/remount the scene — the loader should overlay it and fade out

### Step 5 — Implement reduced-motion fallback
When reducedMotion is true: skip all animation, call setLoading(false) immediately or after a minimal 100ms delay. Do not make the user wait for an animation they cannot see.

### Step 6 — Implement mobile fallback
At 375px: keep the loader short (max 1.5s), avoid long counter timers, avoid paint-heavy fullscreen clip-path animation. Use a simpler reveal or static brand reveal.

### Step 7 — Verify loading state clears
The page must become interactive after the loader exits. Verify: body.loading overflow:hidden is removed, the scroll layer re-enables, and no element remains fixed/blocking after load.

## Phantom Code Visual Standards
The loader must feel:
- Cinematic — composed, intentional, atmospheric
- Short — never overstay its welcome
- Brand-accurate — use Phantom Code black/yellow/xenon language
- Technically clean — zero console errors during load sequence

Never use: generic spinning circle, stock progress bar, lorem ipsum placeholder text, cheap CSS spinner.

## Common Mistakes To Avoid
- Creating a second loading state instead of using the existing store
- Not coordinating with the R3F scene — causes canvas flash
- Not calling setLoading(false) — page stays in loading state permanently
- Making the loader too long — users abandon before the page appears
- Using body overflow:hidden without removing it on completion
- Not testing reduced motion — users with motion sensitivity see a stuck screen
- Forgetting the mobile fallback — clip-path animations are paint-heavy on mobile

## Completion Checklist
- [ ] All relevant files read in full before editing
- [ ] Loading state reads from single source (Zustand or equivalent)
- [ ] Reveal mechanic matches project visual style
- [ ] GSAP cleanup uses ctx.revert()
- [ ] setLoading(false) fires from animation complete, not from cleanup
- [ ] R3F/canvas scene not unmounted/remounted
- [ ] Reduced motion path skips animation and clears load immediately
- [ ] Mobile fallback is shorter and lighter
- [ ] body.loading overflow:hidden is removed after loader exits
- [ ] Zero console errors during load sequence
- [ ] No false completion declared
