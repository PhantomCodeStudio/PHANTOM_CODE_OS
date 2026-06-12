# Phantom Code Homepage Component Stack Decision Report V2

Date: 2026-06-12
Scope: Decision update after Phase 5 text-animation inspection
Mode: Read-only decision/reporting task. No website build work started.

## 1. Current Inspected Categories

1. +40 Scroll Animation
2. +18 Hero Animations
3. +17 Mouse Effect
4. +16 Webgl - ThreeJS Effects
5. +14 Text Animations

## 2. Correct Cumulative Totals

- Total components in pack: 228
- Inspected: 105
- Uninspected: 123
- USE: 5
- ADAPT: 85
- REFERENCE ONLY: 15
- REJECT: 0

USE means best candidate for controlled adaptation, not untouched production reuse.

## 3. Updated GSAP Plugin Rule for GSAP 3.13+

GSAP 3.13+ makes the full GSAP toolset free, including SplitText, ScrambleTextPlugin, MorphSVGPlugin, ScrollSmoother, Flip, Observer, and ScrollTrigger.

The blocker is no longer Club licensing. The real production risk is:

- old CDN runtime imports
- old/private plugin URLs
- outdated import paths
- mixed GSAP versions inside one build
- failing to verify imports in the active project

## 4. Updated Homepage Hero Stack

- Loader motion language: keep the already-locked Phantom Code loader system as the implementation baseline.
- Hero reveal candidate: H-04 DIMAAC Horizon Peel
- Hero slit/preloader reference: H-18 Clip-path Slit Expansion
- Hero shader overlay: W-15 Fractal Glass Parallax
- Secondary hero depth layer: W-10 SDF Lens Blur
- Optional hero cursor accent after core stabilization: H-15 IntroTrailEffect or M-16 HeroImageCursorTrail

Decision: hero should be built from H-04 + W-15 first, with H-18 used as timing and reveal reference rather than as a reason to reopen the already-locked loader work.

## 5. Updated Homepage Scroll Stack

- Hero exit / first transition: S-04 FullscreenClipEffect
- Pinned work reveal: S-29 gsap-pinned-mask-reveal
- Work grid scroll behavior: S-16 sticky-grid-scroll
- Mid-page expansion beat: S-17 ImageExpansionTypography
- Atmospheric close: S-34 hero-parallax
- Optional late-stage art-direction beat: S-37 ascii-image-reveal

Decision: S-29 remains the strongest controlled adaptation candidate in the entire scroll category.

## 6. Updated Cursor / Interactivity Stack

- Base cursor: M-14 SatisfyingCurlyCursor
- Hover reveal layer: M-03 CursorMaskReveal
- Optional image trail layer: M-16 HeroImageCursorTrail
- Optional ambient vignette: M-02 SplitVignette
- Defer advanced GLSL cursor: M-11 WebGLCursorTrail until the base cursor stack is stable

## 7. Updated WebGL / Shader Stack

- Primary hero material layer: W-15 Fractal Glass Parallax
- Secondary blur/depth layer: W-10 SDF Lens Blur
- Work section image grid: W-05 Tutorial Grid
- Hover/image distortion reserve: W-14 Grid Mouse Distortion
- Pixel distortion reserve: W-08 DistortedPixels

Do not approve W-01 WebGPU Gommage for build work until a non-WebGPU fallback is defined.

## 8. Updated Typography / Text Stack Using Phase 5

- Hero headline: T-14 Velocity Marquee + SplitText Word Reveal
- Eyebrow / section labels / micro-copy motion: T-08 CSS Animated Verbs
- Cursor-reactive text layer: T-04 Proximity Scramble
- Scroll typography band: T-10 Letter-Spacing Scroll
- Contact / footer typography option: T-13 Seventeen Agency Scroll Typography
- Heavy manifesto / experimental text moment: T-11 Physics Word Explosion
- React-native text reveal reserve: T-12 Next.js Animated Header

Decision: Phase 5 materially improves the homepage text stack and replaces the old provisional text recommendations.

## 9. Best Mobile / Low-Power Fallback Stack

- Hero image fallback: static image with no shader if WebGL budget is too high
- Blur fallback: CSS blur or no blur, depending on device cost
- Cursor fallback: M-14 base behavior only, no GLSL cursor trail
- Scroll fallback: no pinning on narrow mobile if section readability suffers; use static reveal path like the validated S-29 mobile fallback pattern
- Text fallback: T-08 CSS text motion first, T-14 reduced to simple masked word reveal, T-04 disabled on coarse pointers, T-11 disabled on mobile/coarse pointers
- Work section fallback: CSS grid and static image cards if W-05 is too heavy

Principle: mobile must feel intentionally designed, not like a broken desktop downgrade.

## 10. Recommended First 10 Components To Prepare

1. S-29 gsap-pinned-mask-reveal
2. H-04 DIMAAC Horizon Peel
3. W-15 Fractal Glass Parallax
4. W-10 SDF Lens Blur
5. M-14 SatisfyingCurlyCursor
6. M-03 CursorMaskReveal
7. T-14 Velocity Marquee + SplitText Word Reveal
8. T-08 CSS Animated Verbs
9. W-05 Tutorial Grid
10. S-04 FullscreenClipEffect

These are the best first-prep candidates because they cover the homepage sequence without depending on WebGPU, VFX-JS runtime CDNs, or legacy Three.js first-build risk.

## 11. Whether T-14 Replaces S-31 Dual-Wave Text

Yes.

Decision: T-14 replaces S-31 as the primary homepage text-motion recommendation.

Reason:

- T-14 is stronger as a hero and marquee text system
- T-14 fits the Phantom Code tone more precisely
- T-14 benefits directly from the updated GSAP 3.13+ licensing rule
- S-31 can remain a reference for later secondary scroll typography, but it is no longer the lead recommendation

## 12. Whether T-08 Replaces Any Previous Label / Eyebrow Text Choice

Yes.

Decision: T-08 should replace provisional generic label or eyebrow text motion choices.

Reason:

- CSS-driven
- low risk
- easy to theme
- mobile-friendly
- no GSAP plugin dependency

## 13. Whether T-04 Proximity Scramble Should Be Included In The First Build Or Deferred

Deferred.

Reason:

- it still depends on production import verification for ScrambleTextPlugin and SplitText
- it is interaction polish, not structural homepage architecture
- cursor and hover systems should stabilize first
- coarse-pointer and reduced-motion behavior should be defined before integration

T-04 is a strong Phase 2 interaction layer, not a first controlled build item.

## 14. Whether T-11 Physics Word Explosion Should Be Deferred Due To Matter.js / Mobile Risk

Yes.

Decision: defer T-11.

Reason:

- Matter.js interaction cost
- mobile/coarse-pointer risk
- older dependency mix
- mixed GSAP-version issue in the source
- higher chance of pulling focus away from core homepage clarity

T-11 is an experimental later-stage typography moment, not a first-pass homepage component.

## 15. Components Now Safer Because GSAP Licensing Changed

- T-01 Scroll Text Motion
- T-04 Proximity Scramble
- T-09 MorphSVG text/logo morph reference
- T-12 Next.js Animated Header
- T-14 Velocity Marquee + SplitText Word Reveal
- H-09 and H-10 from prior hero review are no longer license-blocked on SplitText grounds
- S-15 from prior scroll review is no longer license-blocked on SplitText grounds
- M-05 style ScrambleText-based ideas are safer from a licensing perspective if rebuilt with official package imports

Safer does not mean auto-approved. Import hygiene and production verification still matter.

## 16. Components Still Risky

- W-01 WebGPU Gommage: WebGPU and fallback risk
- W-07 and other VFX-JS CDN runtime pieces: production CDN dependency risk
- W-12 The Substance: older R3F stack mismatch
- M-04 ThreeSkullWebGPU: WebGPU with no approved fallback
- M-12 TheSpirit: legacy Three.js
- T-11 Physics Word Explosion: mixed GSAP versions and mobile physics cost
- T-04 and T-09 source implementations: old CDN/private URL risk until rebuilt with official imports
- Any legacy Three.js r99/r112/r117/r122 component: not approved as a first-build item

## 17. Proposed Homepage Sequence

1. Loader: existing locked Phantom Code loader system
2. Hero: H-04-style cinematic reveal
3. Hero text: T-14 primary headline motion
4. First scroll transition: S-04
5. Work / case study section: S-29 plus W-05 as the grid/shader candidate
6. Cursor layer: M-14 base, M-03 hover reveal
7. WebGL / shader layer: W-15 and W-10
8. Typography moment: T-10 or T-13 before any T-11 experiment
9. Footer signature area: existing Phantom Code footer system, with M-03-inspired reveal logic only if it fits the current project architecture

## 18. First Controlled Build Prep List

- lock the current GSAP import strategy to official package imports only
- confirm one GSAP version only
- confirm active Three.js, R3F, and drei versions
- define reduced-motion behavior per component
- define mobile/coarse-pointer fallback behavior per component
- decide whether Lenis stays as-is or needs normalization
- map which approved components slot into existing locked homepage sections
- define shader budget and no-WebGL fallback behavior
- define image/video asset replacement requirements
- define the exact first-build scope so the adaptation does not sprawl

## 19. What Active Project Must Be Audited Before Build Starts

Audit the active Phantom Code website project at `C:\Users\User\Documents\phantom-code-nextjs` before copying any component idea.

Minimum audit targets:

- `package.json`
- `app/page.tsx`
- `app/globals.css`
- `components/loader/LoadingScreen.tsx`
- `components/hero/HeroScene.tsx`
- `components/hero/HeroText.tsx`
- `components/transitions/HeroExitTransition.tsx`
- `components/cases/CaseStudies.tsx`
- `components/cases/CaseChapter.tsx`
- `components/footer/FooterSection.tsx`

Audit goals:

- current GSAP version and import style
- current Three.js / R3F / drei stack
- Lenis usage
- reduced-motion handling
- mobile fallback architecture
- cursor architecture
- where the first 10 approved components can slot in without reopening locked work

## 20. Exact Recommended Next Claude Code Prompt

```text
Audit the active Phantom Code website project at C:\Users\User\Documents\phantom-code-nextjs before any component adaptation begins.

Inspect:
- package.json
- app/page.tsx
- app/globals.css
- components/loader/LoadingScreen.tsx
- components/hero/HeroScene.tsx
- components/hero/HeroText.tsx
- components/transitions/HeroExitTransition.tsx
- components/cases/CaseStudies.tsx
- components/cases/CaseChapter.tsx
- components/footer/FooterSection.tsx

Confirm:
- current GSAP version and import paths
- current Three.js / R3F / drei stack
- Lenis usage
- reduced-motion handling
- mobile/coarse-pointer fallback architecture
- cursor architecture
- whether the approved first 10 components can be integrated without reopening locked work

Do not build.
Do not install packages.
Do not edit files.
Do not copy components yet.

Return a plain copyable Markdown audit report with risks, compatibility notes, and a recommended first adaptation order.
```

## 21. Confirmation No Website Was Built

Confirmed. No website build was started.

## 22. Confirmation No Packages Were Installed

Confirmed. No packages were installed.

## 23. Confirmation No Files Were Deleted

Confirmed. No files were deleted.

## 24. Confirmation Old Master Design Files Were Not Touched

Confirmed. Old Master Design files were not touched.

## 25. Confirmation No Subagents Were Created

Confirmed. No subagents were created.

## Final Decision

Phase 5 changes the homepage stack materially enough that this V2 report should replace the original report for future decision-making.

The next step is not build work. The next step is a safe audit of the active Phantom Code website project before any component is copied or adapted.
