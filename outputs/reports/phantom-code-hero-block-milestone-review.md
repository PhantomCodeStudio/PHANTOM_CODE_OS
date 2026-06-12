# Phantom Code — Hero Block Milestone Review

**Report type:** Milestone review / planning only. No code edited. No files modified.  
**Date:** 2026-06-11  
**Agent:** BLACK ICE (Claude Code)  
**Reviewed by:** BLACK ICE based on full report chain and source inspection  
**Report path:** `C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-hero-block-milestone-review.md`

---

## 1. Files and Reports Inspected

### OS source-of-truth files read

- `C:\Users\User\Documents\PHANTOM_CODE_OS\claude.md`
- `C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\build-standards.md`
- `C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\visual-direction.md`
- `C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\qa-rules.md`

### QA report chain read

- `outputs\reports\phantom-code-first-10-component-prep-report.md`
- `outputs\reports\phantom-code-h18-loader-browser-qa-final-report.md`
- `outputs\reports\phantom-code-h04-hero-entrance-browser-qa-report.md`
- `outputs\reports\phantom-code-t14-hero-text-browser-qa-report.md`

### Source files inspected (read-only, for context)

- `components\loader\LoadingScreen.tsx`
- `components\hero\HeroText.tsx`
- `components\hero\HeroScene.tsx` — (not present, confirmed via page.tsx dynamic import pattern)
- `app\page.tsx`
- `lib\store.ts`

---

## 2. Current Hero Block Status

| Component | Status | QA Stages Completed |
|---|---|---|
| H-18 Loader Refactor | **FULLY CLOSED** | Plan, Implementation, Static QA, Browser QA (5 stages, all PASS) |
| H-04 Hero Entrance | **FULLY CLOSED** | Plan, Implementation, Syntax Verification, Static QA, Browser QA (all PASS) |
| T-14 Phase 1 Word Reveal | **FULLY CLOSED** | Plan, Implementation, Static QA, Accessibility Fix, Browser QA (all PASS) |
| T-14 Phase 2 Velocity Marquee | **DEFERRED by design** | No work started; blocked on `useLenis` velocityRef, coarse-pointer/reduced-motion fallbacks |

The Hero Block sequence — Loader → Hero Entrance → Hero Word Reveal — is complete. All three components have passed every applicable QA gate across all five standard viewports (375, 768, 1024, 1280, 1440) and under reduced-motion emulation.

---

## 3. What Is Now Closed

The following work is permanently closed within the Hero Block. These items must not be reopened unless a later full-site QA reveals a cross-section interaction issue with a specific, named root cause.

| Closed Item | Evidence of Closure |
|---|---|
| H-18 Loader: particle canvas, progress tween, GSAP fade exit, Escape shortcut, idempotent exit guard, body.loading lifecycle | Browser QA final report: 5/5 stages PASS, zero errors |
| H-04 Hero Entrance: loader gate, clip wipe → headline → subhead → scroll cue sequence, once-only replay guard | Browser QA report: all 5 viewports PASS, reduced-motion instant settle PASS |
| T-14 Phase 1 Word Reveal: TextSplitter word spans, per-word stagger (Immersive → by → Design), aria-label/aria-hidden pattern | Browser QA report: word order PASS, a11y tree PASS, reduced-motion plain-text PASS |
| ScrollTrigger cleanup ownership | Closed per session record; WhyPhantom, ProblemSection, MetaballCanvas scoped; no global kill |
| TextSplitter typography utility | Closed; supports word/char split, data-word-index attrs, reduced-motion plain-text render |
| AnimatedVerbs (T-08) | Closed; CSS ticker in WhyPhantom |
| Footer signature | Closed; static QA and browser QA passed |
| PHANTOM_CODE_OS scaffold, wiki, core skills, Awwwards intake | Closed per session record |

---

## 4. What Must Not Be Reopened

The following source files must not be edited unless a task explicitly and specifically names the file and the exact change required. Reopening without cause would invalidate the QA record and create regression risk.

- `components\loader\LoadingScreen.tsx`
- `components\hero\HeroText.tsx`
- `components\hero\HeroScene.tsx`
- `components\typography\TextSplitter.tsx`
- `components\typography\AnimatedVerbs.tsx`
- `components\why\WhyPhantom.tsx`
- `components\footer\FooterSection.tsx` and all footer subcomponents
- `lib\store.ts`
- `app\page.tsx`
- `hooks\useReducedMotion.ts`
- `package.json` / `package-lock.json`

---

## 5. Visual and Motion Assessment

### Sequence coherence

The three Hero Block components now form one coherent choreographic sequence:

1. **Loader (H-18)** — Yellow field (`#FFE900`) with Phantom Code logo, particle canvas converging inward, GSAP progress bar 0→100, 2.5s normal / 0.2s reduced-motion. Exits with GSAP opacity fade (0.3s), then unmounts. `body.loading` cleared. HeroScene canvas (6 canvases) untouched throughout.

2. **Hero Entrance (H-04)** — Gated on Zustand `loading === false`. Hero root held at `opacity:0` for the full duration of the loader. At exit: root reveals instantly (opacity to 1), heading starts at `clip: inset(0 0 100%)` + `y: 40`. Clip wipe resolves (power3.out, 0.8s) → subhead fades up (power3.out, 0.8s, -0.5s overlap) → scroll cue fades in (power2.out, 0.6s, -0.3s overlap). Replay guard confirmed: timeline fires once and does not re-execute.

3. **Word Reveal (T-14 Phase 1)** — On loader exit, H-04 reveals the heading container but the individual word spans begin at `opacity:0, y:40`. TextSplitter has split "Immersive by Design" into three `[data-word-index]` spans. GSAP targets the word array: stagger 0.08s, power3.out, 0.8s each. Verified order: **Immersive first → by second → Design last**. h1 carries `aria-label="Immersive by Design"` (semantic); spans carry `aria-hidden="true"` (correct).

The handoff timing means the user sees: [yellow loader] → [fade to dark/iridescent hero] → [word spans stagger in over R3F scene] → [subhead] → [scroll cue]. This reads as one directed cinematic sequence, not three separate effects.

### Assessment against Phantom Code standard

| Standard | Assessment | Notes |
|---|---|---|
| **Premium** | PASS | Clean, deliberate typography reveal. Yellow/black loader is brand-sharp. Progress mechanic is minimal and functional, not decorative. |
| **Sharp** | PASS | Nothing accidental. Each GSAP target, easing choice, and timing overlap is deliberate. Power3.out is the right curve for a reveal: explosive start, composed finish. |
| **Modern** | PASS | Custom TextSplitter (no Splitting.js dependency), GSAP 3.15 native SplitText-style implementation, Zustand state management, Next.js App Router. Stack is current. |
| **Immersive** | PASS | Hero text composites over R3F HeroScene using `mix-blend-multiply` on `text-black`. The text exists in the 3D space, not on top of it. HeroScene canvas (6) confirmed present at all viewports. |
| **Cinematic** | PASS | Sequence has a director's logic: loader resolves fully before hero opens, hero entrance choreographs three elements in strict order, pacing is controlled. No pop-in, no simultaneous reveal. |
| **Surreal** | PARTIAL | The iridescent R3F scene behind `mix-blend-multiply` type creates a controlled, unexpected visual. Word-by-word reveal adds a moment of controlled strangeness. Could deepen with W-15 shader work later. |
| **Magical** | PARTIAL | The word stagger earns its moment. The scroll cue (see weakness below) diminishes this slightly. |
| **Spiritually resonant** | PARTIAL | Depends on HeroScene's visual output (not re-QA'd here). The copy — "We don't build experiences. We architect realities." — is declarative and confident. Typography at `clamp(8vw, 12vw, 14vw)` is compositionally strong at larger widths. |
| **Artistically unique** | PARTIAL | Bebas Neue is a widely used display typeface (see weakness below). TextSplitter + stagger approach is not unusual at Awwwards quality level. The R3F scene differentiates. |
| **Technically clean** | PASS with caveats | Zero hero block errors. Two pre-existing out-of-scope warnings remain (see Section 8). |
| **Experimental but controlled** | PASS | GSAP ownership, Strict Mode safety, idempotent exit guards, aria patterns — all controlled. The risk surface is well understood. |

### Visual weaknesses noted (not blockers, but on record)

**Weakness 1 — Scroll cue uses `animate-bounce` (Tailwind stock animation)**

Source: `HeroText.tsx` line 97: `className="mt-16 flex flex-col items-center gap-2 animate-bounce"`

`animate-bounce` is the Tailwind utility that generates a CSS `@keyframes bounce` animation. It is a generic, widely-seen pattern. By the Phantom Code motion standard ("Motion must have purpose — it reveals, guides, or rewards. Motion must not be decorative noise"), this is the weakest motion element in the hero block. It is a CSS loop that does not have the easing quality of the GSAP work around it. It is not broken and does not fail QA, but it reads as stock against an otherwise intentional sequence.

Assessment: noted as a future polish item. Resolution would be replacing `animate-bounce` with a scoped GSAP soft pulse (low amplitude, power1.inOut, yoyo:true) that matches the easing language of the word reveal. This is a micro-task, not a blocker for scroll work.

**Weakness 2 — Bebas Neue as sole display typeface**

`font-bebas` is present on the h1. Bebas Neue is heavily associated with generic "bold web design" in 2024–2026. It is not a differentiating typeface at the Awwwards benchmark. This is not a QA failure — the hero sequence is clean — but it is worth noting before the site moves toward a public release. Resolution would be a typography audit pass (possibly introducing a more unusual display weight alongside or replacing Bebas). This is a site-architecture-level decision, not a hero block fix.

**Weakness 3 — Text visibility dependency on HeroScene**

`mix-blend-multiply` + `text-black` means HeroText is visually invisible against any dark HeroScene background. The text only reads on a light or iridescent mid-tone. HeroScene's R3F canvas confirms 6 canvases present at all viewports, but the exact render output (color, luminosity) was not inspected here. If HeroScene has any dark background mode, text becomes invisible. This dependency should be documented and verified as part of any HeroScene-touching task (W-15, W-10) later.

---

## 6. Technical Stability Assessment

| Area | Status | Evidence |
|---|---|---|
| GSAP timeline ownership | CLEAN | All three components use `tlRef.current?.kill()` on unmount; exit guards prevent double-fire; Strict Mode safe |
| Zustand store gating | CLEAN | `loading: true` initial state; `setLoading(false)` called only inside `finishExit()` in LoadingScreen; HeroText gates on `loading` correctly |
| Body class lifecycle | CLEAN | `body.loading` added on mount, removed in `finishExit()` and in cleanup return — no orphaned class |
| Canvas lifecycle | CLEAN | LoadingScreen particle canvas removed on exit (canvas count 7→6); HeroScene canvases (6) unaffected by loader lifecycle |
| Reduced-motion branch | CLEAN | All three components tested with emulated reduced-motion; all have fast-path exits with no animation properties |
| Horizontal overflow | CLEAN | `documentWidth === windowWidth` at all 5 viewports across all three components |
| React warnings | CLEAN | No hydration, no state-update-after-unmount, no duplicate key warnings from hero block |
| GSAP import | CLEAN | Core GSAP from `gsap` npm package; no CDN imports; no private plugin paths |
| Next.js dynamic import | CLEAN | HeroScene is `dynamic(..., { ssr: false })` — correct for WebGL/R3F, no SSR/hydration conflict |
| TypeScript | CLEAN | tsc --noEmit passed during H-04 static QA |
| Escape shortcut | CLEAN | Escape path tested in H-18: idempotent (double-Escape no-op), listener removed after first use |

---

## 7. Accessibility and Reduced-Motion Status

### H-18 Loader (reduced-motion)

- `shouldReduceMotion` gates the particle canvas (`className="hidden"` — no RAF loop runs)
- Progress tween uses `duration: 0.2, ease: 'none'` → loader exits in ~0.2s
- Fade tween uses `duration: 0.001` → loader unmounts near-instantly
- Canvas count during reduced-motion: 6 (no loader particle canvas), confirmed by browser QA

### H-04 Hero Entrance (reduced-motion)

- `reducedMotion` branch: `gsap.set([heading, sub, cue], { opacity: 1, y: 0, clipPath: 'none' })` — instant settle
- No clip wipe, no y translate, no stagger — confirmed by browser QA (`h1Clip:"none"`, transform identity)
- All elements reach final visible state with no motion

### T-14 Phase 1 Word Reveal (reduced-motion)

- TextSplitter renders plain text (no word spans) when reduced-motion is active — `wordSpans: 0` confirmed by browser QA
- HeroText reduced-motion branch: `gsap.set([heading, sub, cue], { opacity: 1, y: 0, clipPath: 'none' })` — instant settle
- `aria-label="Immersive by Design"` intact in all modes; word spans with `aria-hidden="true"` do not exist in reduced-motion mode (no spans to hide)
- Accessibility tree: `heading "Immersive by Design" [level=1]` appears exactly once — confirmed

### Accessibility pattern summary

The `aria-label` on `<h1>` with `aria-hidden` on child word spans is the correct pattern for split-text animation in React/Next.js. Screen readers announce "Immersive by Design" as one heading regardless of whether spans are rendered. This was the specific issue addressed in the T-14 accessibility fix and is now confirmed passing.

---

## 8. Remaining Known Warnings Outside Hero Block

These warnings exist in the browser console but are out of scope for the Hero Block. They should be resolved before the site moves toward a public release, and ideally before scroll section work begins (a clean console baseline makes debugging scroll additions easier).

| Warning | Source | Severity | Resolution path |
|---|---|---|---|
| `THREE.Clock: deprecated … use THREE.Timer` | `HeroScene.tsx` / Three.js 0.184 | LOW — cosmetic; does not affect behavior | Replace `THREE.Clock` with `THREE.Timer` in HeroScene. One-line fix. Requires isolated HeroScene edit. |
| Next.js LCP `priority` hint for `/images/logo.png` | `LoadingScreen.tsx` / Next.js | LOW — performance hint, not error | Add `priority` prop to the `<Image>` tag for the loader logo. One-prop fix. |

Both warnings were observed in H-18, H-04, and T-14 browser QA sessions. Neither was caused by hero block work. Neither affects hero block behavior or accessibility. Both are single-file micro-fixes.

**Recommendation:** Resolve both warnings as a pre-scroll hygiene micro-task before S-04 or S-29 planning begins. This takes the console from 2 warnings to 0, giving a clean baseline for debugging scroll complexity.

---

## 9. Recommended Next Roadmap Item

**Recommended: S-04 Hero Exit Transition — Planning Phase**

After a brief console hygiene pass (THREE.Clock + LCP priority), proceed to S-04 FullscreenClipEffect planning.

Do not start S-29 next. Do not start T-14 Phase 2 next. Do not start W-15 or W-10 next.

---

## 10. Why S-04 Is the Safest Next Step

The first-10 component prep report (Section 7, Recommended Implementation Order) places S-04 at position 8 in the full sequence. However, within the remaining unblocked work, S-04 is now the most logical next item for these reasons:

1. **It directly extends the work just milestoned.** S-04 is the Hero Exit — the moment the user first scrolls away from the hero. Without it, the hero block simply ends. There is no visual continuity between the immersive hero and the first content section (ProblemSection). That break is the most visible gap in the experience right now.

2. **The blocker is resolved.** The first-10 prep report flagged S-04 as blocked on ScrollTrigger cleanup ownership ("Extend after scroll architecture cleanup"). That cleanup is now in the closed work list. The blocker no longer applies.

3. **Planning first, no code.** Starting with a controlled S-04 plan means reading the page.tsx hero→ProblemSection boundary, identifying the scroll trigger scope, and designing the clip-path language before touching any source. This is the same plan-first discipline that produced clean H-18, H-04, and T-14 implementations.

4. **Architectural continuity.** S-04 should use the same clip-path visual language as the loader (H-18 used a slit/fade, H-04 used a clip wipe). A coherent clip language across loader, hero entrance, and hero exit makes the first impression feel like a directed experience rather than three separate effects.

5. **Lower GPU pressure than W-15/W-10.** S-04 is DOM/CSS clip-path, not a WebGL shader. It adds animation cost without adding a new GPU pass. This is the correct sequencing before attempting W-15 or W-10 shader work.

6. **S-29 should wait.** S-29 (pinned image/case-study reveal) is deeper in the page and requires a healthy scroll architecture before adding another pin. Doing S-04 first validates the scroll/pin pattern at the hero boundary before applying it to content sections.

---

## 11. Risks If We Move Directly Into Scroll Work Without Hygiene Pass

If scroll work (S-04 or S-29) is started without first clearing the two console warnings:

- The THREE.Clock deprecation will be present in every subsequent debugging session. When new ScrollTrigger work is added, any new console output will be harder to distinguish from pre-existing noise.
- The LCP priority warning will remain. If a performance audit is run during scroll development, it will surface alongside any new performance notes, complicating triage.
- Neither warning blocks scroll work — they are cosmetic. But the cost of clearing them now (two one-line fixes, no QA gate) is far lower than clearing them later while debugging a scroll interaction.

If S-04 planning reveals that `ProblemSection` has a hidden scroll trigger conflict:

- The current hero block is clean. Any new issue would be isolated to S-04's scope and can be debugged without touching the hero block.
- The risk of S-04 destabilizing H-18/H-04/T-14 is LOW because all three hero block components are loader-gated (not scroll-triggered) and do not interact with ScrollTrigger at all.

If T-14 Phase 2 (Velocity Marquee) is attempted before S-04:

- Phase 2 requires `useLenis` velocityRef integration — a new scroll-velocity hook — which would introduce scroll complexity inside the hero block before the hero exit is designed. This creates a situation where the hero has a velocity-driven marquee but no coherent exit transition. Sequencing is wrong.

---

## 12. Whether Hero Block Is Approved as a Milestone

**YES. The Hero Block is approved as a milestone.**

All three components passed all applicable QA stages:
- H-18: 5/5 browser QA stages PASS, zero errors
- H-04: all 5 viewports PASS, reduced-motion PASS, zero errors
- T-14 Phase 1: all 5 viewports PASS, a11y PASS, reduced-motion PASS, zero errors

The sequence forms one coherent cinematic entrance. The technical implementation is clean: scoped GSAP ownership, correct Zustand gating, proper body class lifecycle, no React/hydration warnings, no horizontal overflow at any breakpoint.

The two visual weaknesses noted (scroll cue `animate-bounce`, Bebas Neue typeface) are enhancement-level observations, not QA failures. They are noted here for future polish consideration and do not prevent moving forward into scroll section work.

**The Hero Block is locked.** It must not be reopened unless a later full-site QA identifies a specific, reproducible interaction issue with named root cause.

---

## 13. Exact Recommended Next Claude Code Prompt

```text
Continue the Phantom Code Agentic OS workflow.

Use Ultra Think.
Return the final report as plain copyable Markdown text in chat.
Do not use UI cards, collapsible blocks, or non-copyable formatting.

Working OS folder:
C:\Users\User\Documents\PHANTOM_CODE_OS

Active website project:
C:\Users\User\Documents\phantom-code-nextjs

Hero Block Milestone is FULLY CLOSED and APPROVED. The following are locked:
- H-18 Loader Refactor
- H-04 Hero Entrance
- T-14 Phase 1 Word Reveal
Do not reopen any of these. Do not redo old reports.

T-14 Phase 2 Velocity Marquee remains deferred.

STEP 1 — Console Hygiene Micro-Task (do this first, before any planning)

Fix two pre-existing out-of-scope warnings:

1. THREE.Clock deprecation in HeroScene:
   File: C:\Users\User\Documents\phantom-code-nextjs\components\hero\HeroScene.tsx
   Fix: Replace THREE.Clock with THREE.Timer (one-line change).
   Confirm exact line in source before editing.

2. Next.js LCP priority hint for /images/logo.png in loader:
   File: C:\Users\User\Documents\phantom-code-nextjs\components\loader\LoadingScreen.tsx
   Fix: Add `priority` prop to the <Image> tag for logo.png.
   Confirm exact line in source before editing.

Rules for STEP 1:
- Do not install packages.
- Do not run npm install.
- Do not run npm run build or next build.
- Do not touch HeroText, store, page, hooks, typography, footer, or any other file.
- After editing, verify the warning is gone by reading the patched line back.
- Write a short fix note (not a full report) in outputs/reports/ confirming both fixes.
- Return the fix note as plain copyable text in chat.

STEP 2 — S-04 Hero Exit Transition Planning (do this after STEP 1 is confirmed)

Produce a controlled plan for S-04 FullscreenClipEffect as the Hero Exit / first scroll transition.

Read first:
C:\Users\User\Documents\PHANTOM_CODE_OS\claude.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\build-standards.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\visual-direction.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\workflow-rules.md
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-first-10-component-prep-report.md
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-hero-block-milestone-review.md

Inspect these source files for context before planning:
C:\Users\User\Documents\phantom-code-nextjs\app\page.tsx
C:\Users\User\Documents\phantom-code-nextjs\components\problem\ProblemSection.tsx
C:\Users\User\Documents\phantom-code-nextjs\components\hero\HeroScene.tsx
C:\Users\User\Documents\phantom-code-nextjs\hooks\useLenis.ts
C:\Users\User\Documents\phantom-code-nextjs\app\globals.css

Plan must include:
1. Where S-04 lives in the page (between hero section and ProblemSection)
2. What exact source files will be edited in implementation
3. What source files must not be touched
4. Clip-path language chosen — must be consistent with H-18 (slit/fade) and H-04 (clip wipe) visual language
5. ScrollTrigger scope: what triggers S-04, when it fires, what it kills on unmount
6. Lenis bridge: how S-04 connects to the existing LenisProvider without creating a second instance
7. Mobile fallback: what S-04 does at 375px (no heavy pin on small screens)
8. Reduced-motion fallback: static section transition, no animated clipping
9. Accessibility: transition layer must not intercept clicks/focus
10. R3F coordination: how S-04 visually transitions away from HeroScene without canvas flicker
11. Risks and mitigations before implementation
12. Exact files to be edited in implementation (named, not approximate)

Rules for STEP 2:
- Plan only. No code.
- No package installs.
- No npm run build.
- No Awwwards component copying.
- Do not edit any source file during planning.
- Save the plan to outputs/reports/phantom-code-s04-hero-exit-plan.md
- Return the plan as plain copyable Markdown text in chat.

Stop after STEP 2.
Do not proceed to S-04 implementation without my explicit approval.
Do not start S-29.
Do not start T-14 Phase 2.
```

---

## Confirmation Checklist

| Item | Status |
|---|---|
| No source files edited in this task | Confirmed |
| No packages installed | Confirmed |
| No npm install run | Confirmed |
| No build commands run | Confirmed |
| No Awwwards components copied | Confirmed |
| H-18 not reopened | Confirmed |
| H-04 not reopened | Confirmed |
| T-14 Phase 1 not reopened | Confirmed |
| S-04 not implemented | Confirmed |
| S-29 not implemented | Confirmed |
| T-14 Phase 2 not implemented | Confirmed |
| Old Master Design files not touched | Confirmed |
| Browser QA not run (read-only source inspection only) | Confirmed |
| Report saved to outputs/reports/ | Confirmed |
