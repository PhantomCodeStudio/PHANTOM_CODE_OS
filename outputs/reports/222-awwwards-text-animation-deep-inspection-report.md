# 222+ Awwwards Pack â€” Text Animation Deep Inspection Report (Phase 5)

**Date:** 2026-06-07
**Phase:** 5 of 14 categories
**Category:** +14 Text Animations
**Inspector:** Claude Code â€” Phantom Code Agentic OS
**Extraction path:** `C:\Users\User\Documents\PHANTOM_CODE_OS\raw\awwwards-components\inspection\+14-text-animations\`

---

## Section 1: Inspection Scope

| Field | Value |
|---|---|
| Category | +14 Text Animations |
| Components inspected | 14 of 14 |
| code.zip files extracted | 14 of 14 |
| Inspection depth | package.json + entry files + source structure |
| Build commands run | NONE |
| npm install run | NONE |
| Original files moved | NONE |

---

## Section 2: Extraction Confirmation

All 14 code.zip files extracted to:
```
inspection\+14-text-animations\01\ through 14\
```

Extraction result: 14/14 OK. Zero failures.

---

## Section 3: Component List

| # | Folder Name | Framework | Entry File |
|---|---|---|---|
| T-01 | ScrollTextMotion-main | Vanilla JS (CDN) | js/index.js |
| T-02 | 3d-text-circle-animation-main | Vite 6 + Three.js r172 | src/main.js |
| T-03 | sketch492-main | Vite 5 + TypeScript + Three.js r168 | src/main.ts |
| T-04 | files | Vanilla JS (CDN) | script.js |
| T-05 | OnScrollTypographyAnimations-main (Set 1) | ES Modules (no bundler) | js/index.js |
| T-06 | OnScrollTypographyAnimations-main (Set 2) | ES Modules (no bundler) | js/index.js |
| T-07 | sketch491-main | Vite 5 + TypeScript + Three.js r168 | src/main.ts |
| T-08 | animated-verbs-ii | Vanilla JS + Splitting.js + SCSS | src/script.js |
| T-09 | morphsvg-converttopath | Vanilla JS (CDN) | src/script.js |
| T-10 | files | Vanilla JS (CDN) | script.js |
| T-11 | files | Vanilla JS (CDN) | script.js |
| T-12 | next-text-reveal-animation | Next.js 16 + React 19 | src/app/page.js |
| T-13 | seventeenagency-scroll-animation | Vite 7 + GSAP | script.js |
| T-14 | files | Vanilla JS (CDN) | script.js |

---

## Section 4: Dependency Matrix

| # | GSAP | Three.js | Lenis | Splitting.js | Matter.js | SplitType | Other | Licensing / Import Risk |
|---|---|---|---|---|---|---|---|---|
| T-01 | 3.x CDN | â€” | â€” | â€” | â€” | â€” | ScrollSmoother, Flip, ScrambleText | No GSAP license blocker on 3.13+; verify official imports and remove CDN runtime |
| T-02 | 3.12.7 npm | r172 npm | â€” | â€” | â€” | â€” | three-msdf-text-utils, normalize-wheel, auto-bind, lil-gui | None |
| T-03 | 3.12.5 npm | r168 npm | â€” | â€” | 0.20.0 npm | â€” | current-device, custom core/libs | None |
| T-04 | 3.14.1 CDN | â€” | â€” | â€” | â€” | â€” | ScrambleTextPlugin CDN, SplitText CDN | No GSAP license blocker on 3.13+; verify public package import path and remove CDN runtime |
| T-05 | 3.x npm | â€” | @studio-freight/lenis | Splitting npm | â€” | â€” | â€” | None |
| T-06 | 3.x npm | â€” | @studio-freight/lenis | Splitting npm | â€” | â€” | â€” | None |
| T-07 | 3.12.5 npm | r168 npm | â€” | â€” | 0.20.0 npm | â€” | current-device, custom core/libs | None |
| T-08 | â€” | â€” | â€” | Splitting.js CDN | â€” | â€” | â€” | None |
| T-09 | GSAP CDN | â€” | â€” | â€” | â€” | â€” | MorphSVGPlugin | No GSAP license blocker on 3.13+; still reference-only due wrong category and production import verification |
| T-10 | 3.x CDN | â€” | â€” | â€” | â€” | â€” | ScrollTrigger CDN | None |
| T-11 | 3.11.0+3.12.5 CDN | â€” | 1.1.20 CDN | â€” | 0.17.1 CDN | SplitType CDN | â€” | None |
| T-12 | 3.14.2 npm | - | 1.3.21 npm | - | - | - | @gsap/react, next@16.2.3, react@19.2.4 | No GSAP license blocker on 3.13+; verify official imports and keep reduced-motion/mobile safeguards |
| T-13 | 3.14.2 npm | â€” | 1.3.17 npm | â€” | â€” | â€” | vite@7.3.1 | None |
| T-14 | 3.14.1 CDN | - | - | - | - | - | SplitText CDN, Observer CDN | No GSAP license blocker on 3.13+; remove CDN runtime imports and verify official package paths |

---

## Section 5: Detailed Component Classification Cards

### T-01 â€” Scroll Text Motion (Codrops)
**Root:** `ScrollTextMotion-main/`
**Framework:** Vanilla JS, CDN-loaded
**Core technique:** GSAP `Flip` plugin for spatial text position swapping + `ScrambleTextPlugin` for character scramble on hover/scroll + `ScrollSmoother` for smooth scroll. Text elements hold `pos-*` and `data-alt-pos` classes for before/after states. FLIP captures the layout shift between them as an animation.
**GSAP plugins used:** ScrollTrigger, ScrollSmoother, Flip, ScrambleTextPlugin
**GSAP 3.13+ licensing status:** No GSAP license blocker if this is migrated to the official GSAP 3.13+ package. ScrambleTextPlugin, ScrollSmoother, Flip, ScrollTrigger, Observer, SplitText, and MorphSVGPlugin are free in current GSAP.
**Adaptation required:**
- Replace CDN loads with npm imports
- Verify ScrambleTextPlugin resolves from the official GSAP 3.13+ package in the target project
- Avoid old CDN/plugin URLs and mixed GSAP versions
- Strip Codrops stylesheet (typekit font CDN) and replace with Phantom Code typography
- Remove debug/demo frame elements
**Phantom Code fit:** Strong â€” Flip-driven text spatial animation is rare and cinematic. The ScrambleText adds digital fragmentation. Strong for Glitch, Abstract Tech, Dark Academia aesthetic sections.
**Mobile:** `ScrollSmoother.create({ normalizeScroll: true })` â€” works on mobile. Touch-compatible.
**Classification:** **ADAPT**
**Effort:** Medium

---

### T-02 â€” 3D Text Circle Animation (Codrops / David Faure)
**Root:** `3d-text-circle-animation-main/`
**Framework:** Vite 6.0.5, Three.js r172, GSAP 3.12.7, TypeScript-adjacent
**Core technique:** Text strings rendered as Three.js `ShaderMaterial` meshes using MSDF (Multi-channel Signed Distance Field) typography. A baked font atlas (`Neuton-Regular.png` + `.json`) provides the glyph SDF data. Multiple text instances are positioned around a circle using `sin`/`cos` with a configurable `circleSpeed` and `amplitude`. Scroll drives camera or speed changes.
**Key dependency:** `three-msdf-text-utils@1.1.7` â€” required for MSDF geometry generation from the font atlas. The atlas is baked for `Neuton-Regular` â€” replacing the font requires regenerating the atlas with `msdf-bmfont-xml` CLI.
**GLSL:** Custom vertex + fragment shader (`text-vertex.glsl`, `text-fragment.glsl`) handling MSDF signed distance, stroke, opacity, color.
**Debug UI:** `lil-gui@0.20.0` â€” MUST remove before production.
**Adaptation required:**
- Regenerate MSDF atlas for Phantom Code brand font
- Remove lil-gui
- Rebuild bundler setup (Vite 6 ready)
- Extract the circle animation speed/amplitude config into scene state
- Replace fixed colors with Phantom Code palette uniforms
**Phantom Code fit:** High â€” 3D orbiting text circle is a signature immersive element for hero sections, loaders, or immersive section backgrounds. Unique, premium, spatially cinematic.
**Mobile:** Three.js canvas resizes on `window.resize` via `canvas.onResize()`. No explicit mobile fallback â€” add `(pointer: coarse)` reduced-motion variant.
**Classification:** **ADAPT**
**Effort:** High (font atlas rebuild + shader adaptation)

---

### T-03 â€” Sketch492 Matrix Scramble Lines (TS + Three.js + Matter.js)
**Root:** `sketch492-main/`
**Framework:** Vite 5.4.1, TypeScript 5.5.3, Three.js r168, GSAP 3.12.5, Matter.js 0.20.0
**Core technique:** 20 lines of randomized character scramble rendered as DOM `<span>` elements (not WebGL). Each `Line` instance picks a random phrase from a pool and animates characters via a custom `Tween` wrapper (`core/tween.ts`) built on GSAP. Characters cycle between `_` placeholder and actual letters using `_showRateA`/`_showRateB` val objects. Auto-hides and re-plays in a loop.
**Framework note:** This component uses a proprietary `core/` and `libs/` layer â€” `MyDisplay`, `Tween`, `Func`, `Util`, `Val` classes. These are custom abstractions wrapping GSAP and Three.js. Three.js is imported but may only be used for utility (not necessarily for rendering in this component â€” `line.ts` uses DOM, not Three.js canvas).
**Matter.js:** Imported in package.json but may not be used in this specific sketch â€” needs further verification.
**Adaptation required:**
- Replace custom `core/` and `libs/` framework with direct GSAP calls
- Remove Matter.js if unused
- Replace hardcoded text strings with brand-relevant content
- Remove `current-device` dependency (use `navigator.userAgentData` or CSS media query)
**Phantom Code fit:** Medium â€” matrix-style scramble lines are strong for dark/tech aesthetic (Glitch, Abstract Tech). Less cinematic for luxury brands.
**Mobile:** `current-device` handles device detection. Add mobile size reduction.
**Classification:** **ADAPT**
**Effort:** High (unwrap proprietary framework)

---

### T-04 â€” Cursor Proximity Scramble Text
**Root:** `files/`
**Framework:** Vanilla JS (CDN-loaded)
**Core technique:** `SplitText.create(p, { type: 'chars', charsClass: 'char' })` splits paragraph text into characters. Each character's center position is tracked via `getBoundingClientRect()`. On `pointermove` / `touchmove`, characters within `data-radius` pixels of the cursor fire `gsap.to()` with `ScrambleTextPlugin` â€” scrambling to random chars then back to original. FPS throttled via `frameInterval = 1000 / maxFps`. Full config driven by `data-*` attributes: `data-radius`, `data-duration`, `data-speed`, `data-scramble-chars`, `data-max-fps`.
**CDN-loaded:** `gsap@3.14.1`, `SplitText`, `ScrambleTextPlugin`, `ScrollTrigger`
**GSAP 3.13+ licensing status:** No GSAP license blocker if using the official GSAP 3.13+ package. SplitText and ScrambleTextPlugin are free in current GSAP.
**Critical issue:** CDN runtime plugin URLs still require production verification. Do not rely on old/private plugin URLs or CDN script tags; migrate to official package imports and confirm the plugin path in the target project.
**Mobile ready:** `touchmove` handler present (line 66-67 in script.js). Touch-ready by design.
**Adaptation required:**
- Replace CDN loads with npm imports
- Verify ScrambleTextPlugin imports from the official GSAP 3.13+ package
- Keep a custom random-char fallback available if project import verification fails
- Strip demo styling (placeholder Lorem ipsum content)
- Data attributes remain â€” design the host HTML to configure the effect
**Phantom Code fit:** Very high â€” cursor-proximity scramble is a direct Phantom Code interactive typography signature. Works on body text, hero text, contact section names.
**Classification:** **ADAPT**
**Effort:** Low-Medium

---

### T-05 â€” On-Scroll Typography Animations Set 1 (Codrops / Mary Lou)
**Root:** `OnScrollTypographyAnimations-main/`
**Framework:** ES modules (no bundler â€” module imports in JS but no package.json)
**Core technique:** 15 distinct on-scroll text animation effects labeled `data-effect1` through `data-effect15`. `Splitting.js` splits text into chars/words. GSAP ScrollTrigger drives per-character or per-word reveals. Effects range from fade-stagger, scale-blur, diagonal sweeps, rotation, skew, clip-mask reveals, parallax offset. `Lenis` (@studio-freight) handles smooth scroll.
**Splitting.js:** Adds `[data-char-index]`, `[data-word-index]` CSS custom properties â€” enables `calc(var(--char-index) * 0.05s)` stagger in CSS and JS without looping.
**Bundler note:** No package.json. ES module imports (`import Lenis from '@studio-freight/lenis'`) â€” this either ran through Parcel or was served as bare ESM. Needs Vite migration.
**Adaptation required:**
- Migrate to Vite + npm dependencies
- Replace `@studio-freight/lenis` with `lenis` (updated package name)
- Select 3-5 effects, discard the rest (15 is too many for production)
- Strip Codrops demo stylesheet (typekit font) and replace with brand fonts
- Verify Splitting.js version compatibility with Vite
**Phantom Code fit:** High â€” Splitting.js-driven character-level reveal system is a core Phantom Code text technique. Especially effects that use diagonal sweeps, blur-in, and stagger-from-center.
**Classification:** **ADAPT**
**Effort:** Medium

---

### T-06 â€” On-Scroll Typography Animations Set 2 (Codrops / Mary Lou)
**Root:** `OnScrollTypographyAnimations-main/` (same folder name as T-05 â€” different archive)
**Framework:** Identical to T-05
**Core technique:** Continuation of T-05's effect system with additional ScrollTrigger-driven animations. The JS entry is structurally identical to T-05 â€” effects queried by `data-effect1` through `data-effect15` but with different animation implementations.
**Adaptation required:** Same as T-05
**Phantom Code fit:** High â€” companion to T-05. Combined with T-05, this gives 30 effect variants to draw from when building text animation systems.
**Note:** T-05 and T-06 should be reviewed together as a combined library of 30 text effects during adaptation.
**Classification:** **ADAPT**
**Effort:** Medium (same migration work as T-05 â€” can do both in one pass)

---

### T-07 â€” Sketch491 Matrix Scramble Lines 30 (TS + Three.js + Matter.js)
**Root:** `sketch491-main/`
**Framework:** Identical to T-03 (Vite 5.4.1, TS 5.5.3, Three.js r168, GSAP 3.12.5, Matter.js 0.20.0)
**Core technique:** Companion to T-03 â€” renders 30 lines of scramble animation vs T-03's 20. Same `core/`/`libs/` proprietary framework. Same `Line` class behavior.
**Key difference:** `const num = 30` (vs 20 in T-03) â€” larger canvas fill, denser matrix effect.
**Adaptation required:** Same as T-03. Can be adapted in the same pass as T-03.
**Phantom Code fit:** Medium â€” same as T-03. Denser version.
**Note:** T-03 and T-07 are essentially the same component at different densities. Inspect T-03 first; T-07 adaptation is the same work.
**Classification:** **ADAPT**
**Effort:** High (same as T-03)

---

### T-08 â€” Animated Verbs II (CSS-Only Splitting.js)
**Root:** `animated-verbs-ii/`
**Framework:** Vanilla JS â€” one line: `Splitting();`. Pure CSS animation via SCSS.
**Core technique:** 6 verb-themed animation presets, each as a CSS `@keyframes` on `.headline` elements. Splitting.js adds `[data-char-index]` and `[data-distance-percent]` attributes â€” the CSS uses `--distance-percent` as a stagger multiplier. Zero runtime JS animation logic.

**The 6 presets:**
- `headline--yell` â€” character scale explosion
- `headline--ghost` â€” opacity fade with delay
- `headline--sail` â€” horizontal slide with stagger
- `headline--shiver` â€” rapid micro-rotation vibration
- `headline--fade` â€” opacity pulse (50% at midpoint)
- `headline--rock` â€” rotation rock-and-bounce

**Compiled dist:** `dist/` contains pre-compiled `script.js` + `style.css` â€” usable without Sass tooling.
**No runtime deps beyond:** `Splitting()` (one CDN call) and CSS custom properties.
**Original credit:** Based on Animated Verbs by hexagoncircle (CodePen).
**Adaptation required:**
- Replace SCSS color variables with Phantom Code palette
- Select the 1-2 most relevant animation presets for the target section
- Confirm `Splitting.js` included in project
- No bundler required â€” works with one `<script>` tag
**Phantom Code fit:** High â€” CSS-driven character animation is robust, performant, and requires no GSAP Club license. The shiver/ghost/sail presets fit Phantom Code surreal-text sections well.
**Mobile:** CSS `@keyframes` â€” fully mobile-compatible. No JS on tick.
**Classification:** **USE**
**Effort:** Very Low

---

### T-09 â€” MorphSVG Shape Morph
**Root:** `morphsvg-converttopath/`
**Framework:** Vanilla JS (CDN)
**Core technique:** GSAP `MorphSVGPlugin.convertToPath()` normalizes `<circle>`, `<rect>`, `<polygon>` SVG elements into `<path>` elements. Then `gsap.timeline()` morphs: `#triangle â†’ #a`, `#square â†’ #b`, `#circle â†’ #c` in a looping yoyo timeline.
**GSAP 3.13+ licensing status:** MorphSVGPlugin is free in current GSAP when using the official GSAP 3.13+ package.
**Category note:** This component is in the Text Animations category but performs SVG shape morphing â€” it does not animate text. It is misclassified in this pack.
**Adaptation blocker:** Not a GSAP license issue anymore. The blocker is production import verification, old/private CDN/plugin URL risk, and wrong category fit.
**Phantom Code fit:** Low for this category. SVG shape morphing has use cases for logo reveal or icon transition, but this is not a text animation and should remain outside the homepage text stack.
**Classification:** **REFERENCE ONLY**
**Reason:** Wrong category (SVG, not text) plus import-path verification risk. Study the morphing pattern for later logo or icon work, but do not prioritize it for the homepage text system.

---

### T-10 â€” Letter-Spacing Scroll Expansion
**Root:** `files/`
**Framework:** Vanilla JS (CDN)
**Core technique:** GSAP ScrollTrigger drives `letter-spacing`-equivalent behavior via CSS `gap` on `.row` flex containers. As each row enters the sticky-bar center zone, `row.style.gap` expands from `1em` â†’ `15em` (desktop) or `10em` (mobile). Rows contract as they exit the zone. Sticky bar scrolls from `top: 50%` â†’ `top: 92%` during footer section.
**Dependencies:** GSAP 3.x CDN + ScrollTrigger CDN (both public, no Club)
**Responsive:** `window.innerWidth < 900` breakpoint adjusts maxGap and minGap.
**Adaptation required:**
- Replace CDN with npm imports
- Replace stock image and placeholder text
- Adjust trigger points for Phantom Code scroll pacing
- Replace sticky-bar concept with brand element (logo, navigation item, or typographic mark)
**Phantom Code fit:** High â€” letter-spacing expansion on scroll is a premium typography technique commonly seen on Awwwards sites. Works for client/partner logo sections, team grids, or typographic feature sections.
**Mobile:** Responsive breakpoints present. Fully mobile-compatible.
**Classification:** **ADAPT**
**Effort:** Low

---

### T-11 â€” Matter.js Physics Word Explosion
**Root:** `files/`
**Framework:** Vanilla JS (CDN)
**Core technique:** `SplitType` (not GSAP SplitText) splits paragraph text into words. On a ScrollTrigger threshold, highlighted words are converted into Matter.js `Bodies.rectangle()` rigid bodies with `{ isStatic: false }`. A `floor` boundary prevents words from falling off-screen. Words launch with initial `y` velocity and collide with the floor. Non-highlighted words stay static in the DOM.
**Physics config:** `Engine.create({ gravity: { x: 0, y: 0 } })` â€” zero initial gravity, implying velocity is set manually or gravity is toggled. Runner runs the physics loop.
**Dependencies:** Matter.js 0.17.1 CDN, SplitType CDN, GSAP 3.11.0 CDN, GSAP 3.12.5 CDN (CONFLICT), ScrollTrigger CDN, Lenis 1.1.20 CDN
**Critical issue:** Two GSAP versions loaded simultaneously â€” `gsap@3.11.0` and `gsap@3.12.5`. This creates a namespace collision. The second load likely overwrites the first, but this is an unstable setup.
**Adaptation required:**
- Fix GSAP version conflict â€” use single version (3.14.x)
- Replace CDN with npm imports (`gsap`, `lenis`, `matter-js`, `split-type`)
- Update to `lenis@1.3.x` (from 1.1.20)
- Calibrate physics parameters for Phantom Code content density
- Add graceful mobile fallback â€” physics word explosion may be too intense on low-power devices
**Phantom Code fit:** High â€” physics-driven word explosion is a signature "magical" Phantom Code moment. Strong for homepage about sections, manifesto reveals, or immersive narrative sections.
**Mobile:** Physics performance is CPU-intensive â€” add `(pointer: coarse)` fallback that removes physics and plays a simple fade instead.
**Classification:** **ADAPT**
**Effort:** Medium

---

### T-12 â€” Next.js Animated Header (React + GSAP SplitText)
**Root:** `next-text-reveal-animation/`
**Framework:** Next.js 16.2.3, React 19.2.4, GSAP 3.14.2, Lenis 1.3.21
**Core technique:** React component `AnimatedHeader` wraps GSAP `SplitText.create()` with `useGSAP` hook. Three animation modes controlled via props:
- Default: Viewport-triggered instant reveal (ScrollTrigger `toggleActions`)
- `animateOnScroll`: ScrollTrigger-linked reveal
- `scrub`: ScrollTrigger scrub for scroll-linked character position

**Animation:** Char-level `x: 100 â†’ 0`, `opacity: 0 â†’ 1`, `skewX: 20 â†’ 0` with `power3.out` easing. Line-aware stagger â€” characters in the same line stagger from `charIndexInLine`. SplitText `autoSplit: true` for resize-safe re-splitting.
**SplitText status:** FREE in current GSAP. Use the official GSAP 3.13+ package and preserve reduced-motion/mobile behavior during integration.
**Lenis:** `lenis@1.3.21` via `ReactLenis` wrapper from `lenis/react`.
**Adaptation required:**
- Extract `AnimatedHeader.jsx` into target project's component library
- Replace `lenis/react` if target project uses vanilla Lenis
- Remove Next.js frame (`app/layout.js`, `next.config.mjs`) â€” extract only the component
- Adjust animation params to Phantom Code motion language
- Add mobile consideration for `autoSplit` triggering on resize
**Phantom Code fit:** Very high â€” `AnimatedHeader` is a clean, reusable React text reveal component. The three-mode design (`animateOnScroll`, `scrub`, instant) covers most hero/section use cases.
**Classification:** **ADAPT**
**Effort:** Low-Medium

---

### T-13 â€” Seventeen Agency Scroll Typography (Codrops reference)
**Root:** `seventeenagency-scroll-animation/`
**Framework:** Vite 7.3.1, GSAP 3.14.2, Lenis 1.3.17
**Core technique:** Infinite Lenis scroll (`{ infinite: true }`) drives gap-expansion on contact/text rows. Center of viewport tracked via `getVisualCenter()`. As each row approaches center, `gap` expands; as it exits, gap contracts. Image swaps as centered row changes using `currentIconIndex`. All row transitions are CSS gap changes driven by ScrollTrigger `scrub`.
**Inspired by:** Seventeen Agency website â€” contact section scroll behavior.
**Dependencies:** All public npm â€” no Club, no CDN hacks.
**Vite version:** 7.3.1 â€” very new (Vite 7 released ~2025). Should be confirmed compatible with target project's Vite version.
**Adaptation required:**
- Replace placeholder content (contact names, images) with brand content
- Adjust gap values for Phantom Code typography scale
- Replace center-tracking image with Phantom Code visual asset
- Test `{ infinite: true }` Lenis interaction with rest of page scroll
**Phantom Code fit:** High â€” clean gap-expansion scroll typography is usable for client/agency-style sections. The infinite scroll behavior is a premium scroll experience element.
**Mobile:** `window.innerWidth < 1000` breakpoint present. Mobile-aware.
**Classification:** **ADAPT**
**Effort:** Low

---

### T-14 â€” Velocity Marquee + SplitText Word Reveal
**Root:** `files/`
**Framework:** Vanilla JS (CDN)
**Core technique:** Two systems combined:
1. GSAP `Observer` monitors `wheel/touch/scroll` `deltaY` â†’ sets `targetVelocity`. Marquee track speed is proportional to `targetVelocity`. Marquee slows when scroll stops.
2. `SplitText.create(block, { type: 'words', mask: 'words' })` creates word-level clip-mask containers. Multi-block text reveal: as scroll progresses through phases, words slide in from `yPercent: 100` to `yPercent: 0`. Outgoing words slide to `yPercent: 100` simultaneously. `overlapCount = 3` creates staged word-by-word overlap.

**Dependencies:** GSAP 3.14.1 CDN, SplitText (free in current GSAP), Observer (free), ScrollTrigger (free)
**No Club dependency.** All plugins used are free in the official GSAP 3.13+ package.
**CDN note:** The public CDN path may work for demo use, but Phantom Code production builds must replace CDN runtime plugin loading with official package imports and verified paths.
**Adaptation required:**
- Replace CDN with npm imports
- Replace Lorem ipsum with brand content
- Adjust `overlapCount` and phase pacing for Phantom Code scroll speed
- Replace marquee placeholder text with brand tagline
- Add mobile pause for marquee on reduced-motion preference
**Phantom Code fit:** Very high â€” velocity-driven marquee + word reveal is a premium pattern seen on top Awwwards sites. The word-clipping via `mask: 'words'` is clean and production-ready.
**Mobile:** `touchmove` event handled natively by Observer. Mobile-compatible.
**Classification:** **ADAPT**
**Effort:** Low-Medium

---

## Section 6: Classification Summary

| # | ID | Component | Classification | Effort |
|---|---|---|---|---|
| 1 | T-01 | Scroll Text Motion (Flip + ScrambleText) | ADAPT | Medium |
| 2 | T-02 | 3D Text Circle (Three.js MSDF) | ADAPT | High |
| 3 | T-03 | Sketch492 Matrix Scramble Lines 20 | ADAPT | High |
| 4 | T-04 | Cursor Proximity Scramble | ADAPT | Low-Medium |
| 5 | T-05 | On-Scroll Typography Set 1 (15 effects) | ADAPT | Medium |
| 6 | T-06 | On-Scroll Typography Set 2 (15 effects) | ADAPT | Medium |
| 7 | T-07 | Sketch491 Matrix Scramble Lines 30 | ADAPT | High |
| 8 | T-08 | Animated Verbs II (CSS-only) | **USE** | Very Low |
| 9 | T-09 | MorphSVG Shape Morph | REFERENCE ONLY | â€” |
| 10 | T-10 | Letter-Spacing Scroll Expansion | ADAPT | Low |
| 11 | T-11 | Matter.js Physics Word Explosion | ADAPT | Medium |
| 12 | T-12 | Next.js Animated Header (React) | ADAPT | Low-Medium |
| 13 | T-13 | Seventeen Agency Scroll Typography | ADAPT | Low |
| 14 | T-14 | Velocity Marquee + Word Reveal | ADAPT | Low-Medium |

**USE: 1** | **ADAPT: 12** | **REFERENCE ONLY: 1** | **REJECT: 0**

---

## Section 7: USE Components Detail

### T-08 â€” Animated Verbs II
**Why USE:** Zero runtime JS animation dependency. One `Splitting()` call provides the char-index data attributes. All animation lives in CSS `@keyframes`. The `dist/` folder contains pre-compiled output that works without any build step.
**How to USE:** Drop `dist/style.css` and `dist/script.js`. Include `Splitting.js` (CDN or npm). Apply `data-splitting` to headlines. Apply the appropriate `headline--*` class. Done.
**Best Phantom Code presets:** `headline--ghost` (opacity ghost â€” surreal), `headline--shiver` (vibration â€” fragmentation/tension), `headline--sail` (horizontal sweep â€” cinematic).
**Warning:** Replace SCSS `$colors` palette before production. Current colors are demo placeholders.

---

## Section 8: GSAP 3.13+ Plugin Licensing and Import Audit

| Plugin | License Blocker on GSAP 3.13+? | Appears In | Production Path |
|---|---|---|---|
| ScrambleTextPlugin | NO | T-01, T-04 | Use the official GSAP 3.13+ package; verify import path and remove CDN runtime usage during production setup |
| MorphSVGPlugin | NO | T-09 | Use the official GSAP 3.13+ package if this SVG technique is ever adapted; do not rely on old/private plugin URLs |
| SplitText | NO | T-04, T-12, T-14 | Use the official GSAP 3.13+ package and verify production import paths |
| ScrollSmoother | NO | T-01 | Use the official GSAP 3.13+ package and remove CDN runtime usage |
| Flip | NO | T-01 | Use the official GSAP 3.13+ package |
| Observer | NO | T-14 | Use the official GSAP 3.13+ package |
| ScrollTrigger | NO | T-01, T-04, T-05, T-06, T-10, T-11, T-12, T-13, T-14 | Use the official GSAP package |

**Current rule:** GSAP 3.13+ makes the full GSAP toolset free, including formerly Club-only plugins such as SplitText, ScrambleTextPlugin, MorphSVGPlugin, ScrollSmoother, Flip, Observer, and ScrollTrigger.

**Remaining production risk:** old CDN/plugin URLs, outdated import paths, mixed GSAP versions, and failure to verify imports inside the active project. CDN runtime imports are still not allowed in Phantom Code production builds.

---

## Section 9: Three.js Components Detail

### T-02 â€” 3D Text Circle
- **Three.js version:** r172 â€” current, safe
- **Technique:** MSDF text rendering (signed distance field typography)
- **GLSL shaders:** `text-vertex.glsl` (transforms), `text-fragment.glsl` (MSDF signed distance, stroke, opacity)
- **Font atlas:** `Neuton-Regular.png` + `Neuton-Regular-msdf.json` â€” baked for one font only
- **Regenerating atlas:** `npx msdf-bmfont-xml -f json -s 42 <font.ttf>` â€” required for brand font swap
- **WebGPU:** No â€” standard WebGL renderer
- **Bundler:** Vite 6 + `vite-plugin-glsl@1.3.1` (required for GLSL imports)

### T-03 / T-07 â€” Sketch492/491 Matrix Lines
- **Three.js version:** r168 â€” modern, safe
- **Rendering:** DOM-based character spans, NOT Three.js canvas rendering (Three.js imported in package.json but rendering appears to be DOM, not canvas â€” verify during adaptation)
- **WebGPU:** No
- **Bundler:** Vite 5 + TypeScript 5.5

---

## Section 10: Splitting.js Usage Pattern

Three components use `Splitting.js` (T-05, T-06, T-08). This is the key pattern:

```html
<h2 data-splitting class="headline headline--ghost">ghosting</h2>
```

```js
Splitting(); // One call â€” scans all [data-splitting] elements
```

```css
.headline--ghost .char {
  --del: calc(var(--char-index) * 0.05s);
  animation: ghost var(--dur) var(--del) ease-in-out infinite;
}
```

**The `--char-index` and `--distance-percent` CSS custom properties are set automatically by Splitting.js.** No loop needed. The entire animation stagger is CSS-calculated.

This is the most portable and performant text animation pattern in this category.

---

## Section 11: MSDF Text System Reference

For T-02 adaptation, the MSDF process:

```
1. Select font (OTF/TTF)
2. Run: npx msdf-bmfont-xml -f json -s 42 YourFont.ttf
3. Outputs: YourFont.png (atlas) + YourFont.json (glyph metrics)
4. Import both into Three.js text component
5. Pass font.json to MSDFTextGeometry({ text, font })
6. Pass atlas PNG as THREE.TextureLoader texture â†’ uMap uniform
```

Config params in T-02:
- `circleSpeed` â€” rotation speed
- `amplitude` â€” vertical wave on circle path
- `index` â€” position offset for each text ring
- `lerpFactor` â€” smooth follow (scroll/mouse)

---

## Section 12: Phantom Code Homepage Text Stack Recommendation

Based on Phase 5 findings, the recommended text animation stack for the Phantom Code homepage:

| Position | Component | Technique | Why |
|---|---|---|---|
| Hero headline reveal | T-14 | Velocity word reveal + clip mask | Premium scrub reveal with scroll momentum |
| Section labels / eyebrow text | T-08 | CSS ghost/sail preset | Zero-dep, instant, robust |
| Cursor text interaction | T-04 | Proximity scramble | Direct Phantom Code cursor signature |
| Immersive text section | T-11 | Physics word explosion | Magical cinematic moment |
| Scroll-driven typography | T-10 / T-13 | Letter-spacing expansion | Clean premium scroll type |
| Hero 3D orbiting text | T-02 | MSDF 3D text circle | Distinctive visual, loader/hero alternative |

---

## Section 13: Technique Cross-Reference with Prior Phases

| Technique | Text Category | Scroll Category (Phase 1) | Hero Category (Phase 2) | Mouse Category (Phase 3) |
|---|---|---|---|---|
| GSAP SplitText | T-12, T-14 | S-15 (import verification only) | H-09, H-10 | â€” |
| Splitting.js | T-05, T-06, T-08 | â€” | â€” | â€” |
| Lenis scroll | T-05, T-06, T-11, T-12, T-13, T-14 | S-many | H-many | M-many |
| GSAP ScrollTrigger | T-01, T-04, T-05, T-06, T-10, T-11, T-12, T-13, T-14 | All | All | â€” |
| Three.js text | T-02 | â€” | â€” | â€” |
| Matter.js physics | T-03, T-07, T-11 | â€” | â€” | â€” |
| GSAP ScrambleText | T-01, T-04 | â€” | â€” | M-05 (requires GSAP 3.13+ import verification) |
| Velocity-driven animation | T-14 | S-31 (marquee) | â€” | M-many |

---

## Section 14: Dependency Risk Register

| Risk | Components Affected | Severity | Mitigation |
|---|---|---|---|
| ScrambleTextPlugin import verification | T-01, T-04 | Medium | Use official GSAP 3.13+ package, remove CDN runtime imports, verify production import path |
| MorphSVGPlugin import verification / wrong category | T-09 | Medium | T-09 is REFERENCE ONLY for homepage text; only revisit for SVG/logo work after import verification |
| @studio-freight/lenis deprecated name | T-05, T-06 | Low | Replace with `lenis` package (same API) |
| Matter.js v0.17.1 (old) | T-11 | Low-Medium | Update to 0.19.x or 0.20.x before integration |
| Mixed GSAP versions | T-11 | High | Fix: use single GSAP version (3.14.x) |
| Vite 7.x compatibility | T-13 | Low | Verify against project Vite version |
| MSDF font atlas locked to Neuton | T-02 | Medium | Regenerate atlas with brand font before use |
| lil-gui debug UI | T-02 | Low | Remove before production |
| Proprietary core/libs framework | T-03, T-07 | Medium | Unwrap to direct GSAP calls during adaptation |
| Old CDN/private plugin URLs may fail in prod | T-04, T-09 | High | Replace with official GSAP 3.13+ package imports and verify production bundle |

---

## Section 15: Bundler / Build System Summary

| # | Bundler | Version | Status |
|---|---|---|---|
| T-01 | None (CDN) | â€” | Works as-is with CDN, needs npm migration |
| T-02 | Vite | 6.0.5 | Modern, ready |
| T-03 | Vite | 5.4.1 | Modern, ready |
| T-04 | None (CDN) | â€” | Needs npm migration |
| T-05 | None (ES modules) | â€” | Needs Vite migration |
| T-06 | None (ES modules) | â€” | Needs Vite migration |
| T-07 | Vite | 5.4.1 | Modern, ready |
| T-08 | None (CDN) | â€” | Works without bundler |
| T-09 | None (CDN) | â€” | Reference only |
| T-10 | None (CDN) | â€” | Needs npm migration |
| T-11 | None (CDN) | â€” | Needs npm migration |
| T-12 | Next.js | 16.2.3 | Framework-specific â€” extract component |
| T-13 | Vite | 7.3.1 | Very new â€” verify compatibility |
| T-14 | None (CDN) | â€” | Needs npm migration |

---

## Section 16: Mobile Safety Assessment

| # | Mobile Issue | Solution |
|---|---|---|
| T-02 | No explicit mobile fallback for 3D canvas | Add `(pointer: coarse)` reduced scene or 2D fallback |
| T-03 / T-07 | Physics loop may be intensive on low-power | Add `current-device` check (already imported) for animation reduction |
| T-11 | Matter.js physics CPU-intensive | Disable physics on `(pointer: coarse)` â€” show simple word reveal instead |
| T-04 | Touch-ready (`touchmove` present) | OK â€” designed for touch |
| T-08 | CSS animations â€” fully mobile | No action needed |
| T-14 | Observer handles touch natively | OK â€” mobile-compatible |
| T-12 | `autoSplit: true` handles resize | OK â€” Next.js SSR consider hydration |

---

## Section 17: Priority Order for Adaptation

Priority based on Phantom Code homepage component stack decision (from Phase 5 findings):

| Priority | Component | Use Case | Build Window |
|---|---|---|---|
| 1 | T-14 (Velocity Word Reveal) | Hero section text reveal | Phase 1 build |
| 2 | T-08 (CSS Animated Verbs) | Section labels, eyebrow text | Phase 1 build |
| 3 | T-04 (Cursor Proximity Scramble) | Cursor interaction text | Phase 1 build |
| 4 | T-10 (Letter-Spacing Scroll) | Client/partner section typography | Phase 2 build |
| 5 | T-13 (Seventeen Agency) | Contact/footer typography | Phase 2 build |
| 6 | T-11 (Physics Word Explosion) | About/manifesto section | Phase 2 build |
| 7 | T-12 (Next.js AnimatedHeader) | React project text reveals | Framework-specific |
| 8 | T-02 (3D Text Circle) | Hero/loader 3D text element | Complex â€” Phase 3 |
| 9 | T-05 / T-06 (Splitting Effects) | Effect library reference | Reference first |
| 10 | T-01 (Flip + ScrambleText) | High-impact section | Import verification first |
| 11 | T-03 / T-07 (Matrix Lines) | Aesthetic/ambient text | Unwrap framework first |
| â€” | T-09 (MorphSVG) | â€” | REFERENCE ONLY |

---

## Section 18: Cross-Phase Homepage Text Stack Update

Updated Phantom Code homepage text stack after all 5 phases:

| Section | Primary Text Component | Secondary Text Component |
|---|---|---|
| Preloader / intro text | T-08 (CSS sail/ghost preset) | T-14 (word reveal for tagline) |
| Hero headline | T-14 (velocity word reveal, clip mask) | H-04 from Phase 2 (scroll pin) |
| Work/portfolio labels | T-10 (letter-spacing scroll) | T-08 (CSS ghost preset) |
| Cursor text interaction | T-04 (proximity scramble) | M-14 from Phase 3 |
| Immersive section text | T-11 (physics explosion) | T-13 (Seventeen Agency gap scroll) |
| Footer/contact | T-13 (Seventeen Agency) | T-10 (spacing contraction) |
| 3D orbiting text element | T-02 (MSDF circle) | W-15 from Phase 4 (glass parallax) |

---

## Section 19: Files Created During This Inspection

| File | Action | Status |
|---|---|---|
| `inspection\+14-text-animations\01\` through `14\` | Extracted | OK |
| `outputs\reports\222-awwwards-text-animation-deep-inspection-report.md` | Created | This file |

---

## Section 20: Files Preserved Untouched

| File | Status |
|---|---|
| `raw\awwwards-components\222-awwwards-components-upd-001\Awwwards Pack\+14 Text Animations\` | Untouched â€” originals preserved |
| All nested `code.zip` files in original pack location | Untouched |
| `Downloads\222+ Awwwards components UPD-001.zip` | Untouched |
| All active website project files | Not accessed |
| `~/.claude/master-design/` | Not accessed |

---

## Section 21: Inspection Constraints Followed

| Constraint | Confirmed |
|---|---|
| No website built | CONFIRMED |
| No npm install run | CONFIRMED |
| No build commands run | CONFIRMED |
| No original component files moved | CONFIRMED |
| No files deleted | CONFIRMED |
| No old Master Design files touched | CONFIRMED |
| No subagents created | CONFIRMED |
| No components copied into active project | CONFIRMED |

---

## Section 22: Cumulative Phase Progress

| Phase | Category | Components | USE | ADAPT | REF ONLY | REJECT |
|---|---|---|---|---|---|---|
| 1 | +40 Scroll Animation | 40 | 1 | 34 | 5 | 0 |
| 2 | +18 Hero Animations | 18 | 0 | 18 | 0 | 0 |
| 3 | +17 Mouse Effect | 17 | 1 | 11 | 5 | 0 |
| 4 | +16 Webgl - ThreeJS Effects | 16 | 2 | 10 | 4 | 0 |
| 5 | +14 Text Animations | 14 | 1 | 12 | 1 | 0 |
| **TOTAL** | **5 of 14 categories** | **105** | **5** | **85** | **15** | **0** |

**123 components still uninspected** (228 - 105 = 123). 9 categories remain.
## Section 24: Phase 5 Licensing Correction Summary
| Topic | Corrected Position |
|---|---|
| GSAP licensing | GSAP 3.13+ makes the full GSAP toolset free, including SplitText, ScrambleTextPlugin, MorphSVGPlugin, ScrollSmoother, Flip, Observer, and ScrollTrigger |
| Current blocker | Not Club licensing. The remaining blocker is production import hygiene: old CDN/plugin URLs, outdated import paths, mixed versions, and unverified bundle behavior |
| T-04 | No license blocker. Still requires official package imports, CDN removal, and mobile/reduced-motion review |
| T-09 | No license blocker. Still REFERENCE ONLY because it is the wrong category for homepage text and needs import verification if ever reused for SVG/logo work |
| T-12 | No license blocker. Keep official imports and preserve reduced-motion/mobile-safe behavior |
| T-14 | No license blocker. Remove CDN runtime usage and verify official package imports before production use |
| Phase 5 status | Complete. Text Animations are now inspected and incorporated into the cumulative homepage stack decisions |

---

## Section 23: Recommended Next Inspection Phase

**Phase 6: +15 Hover Effects (15 components)**

Priority reason: Hover Effects directly feed Phantom Code's interactive card, link, gallery, and image hover systems. These are needed across client projects immediately. After the large text animation category, hover effects are the most universally applicable remaining category.

Prompt for next phase:
```
Begin Deep Inspection Phase 6. Category: +15 Hover Effects
Source: C:\Users\User\Documents\PHANTOM_CODE_OS\raw\awwwards-components\222-awwwards-components-upd-001\Awwwards Pack\+15 Hover Effects\
Extract to: inspection\+15-hover-effects\01\ through 15\
Report file: 222-awwwards-hover-effect-deep-inspection-report.md
Deliver as single copyable code block. Stop after writing the report.
```



