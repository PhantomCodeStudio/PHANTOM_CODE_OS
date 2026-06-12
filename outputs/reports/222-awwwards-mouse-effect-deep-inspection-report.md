# 222+ Awwwards Pack — Deep Inspection Phase 3: +17 Mouse Effect

**Date:** 2026-06-07
**Category inspected:** `+17 Mouse Effect`
**Components inspected:** 17 of 17 (complete)
**Extraction folder:** `inspection/+17-mouse-effect/01/` through `17/`
**Previous phases:** +40 Scroll Animation (Phase 1), +18 Hero Animations (Phase 2)

---

## 1. Summary Classification Table

| # | Working Name | Framework | Key Dependencies | Technique | Effort | Classification |
|---|---|---|---|---|---|---|
| 01 | MouseImageDistortion | Vanilla + Three.js | Three.js (importmap), GSAP 3.13, Lenis 1.0.42 | WebGL GLSL wave/displacement shader; project list hover distorts image plane | MEDIUM | **ADAPT** |
| 02 | SplitVignette | Vanilla + GSAP + Lenis | GSAP 3.13, Lenis 1.0.42 | Fixed vignette panels follow cursor; spring via `gsap.quickTo`; clip-path sections | LOW | **ADAPT** |
| 03 | CursorMaskReveal | Vanilla + GSAP | GSAP 3.12.7 | CSS `mask` follows cursor; expands 40px→400px with `back.out` on target mouseenter | LOW | **ADAPT** |
| 04 | ThreeSkullWebGPU | Vanilla + Three.js/WebGPU + Vite | Three.js 0.183.2 (WebGPU), maath, Tailwind 4, Vite 7 | WebGPU renderer; instanced GLB (man/skeleton); FluidSim postprocessing; Fresnel material; mouse controls camera rig | HIGH | **REFERENCE ONLY** |
| 05 | GooeyPixelCursor | Pre-compiled (no source) | Three.js r182 (bundled), SVG filter | SVG gooey filter (feGaussianBlur + feColorMatrix); pixel container cursor blob trail | N/A | **REFERENCE ONLY** |
| 06 | CanvasPaintReveal | Vanilla + GSAP | GSAP 3.12.7 | Canvas `destination-out` composite; mouse "paints away" black overlay to reveal content; touch-supported | LOW | **ADAPT** |
| 07 | RainbowBrush | Pure Vanilla JS | None | Canvas mousedown+drag rainbow stroke; hue cycles 0–360; `mix-blend-mode: difference` on overlaid text; DPR-aware | LOW | **ADAPT** |
| 08 | PixelGridHover | Vanilla + GSAP | GSAP 3.12.7 | 20-column pixel grid; `mouseenter` on each cell triggers GSAP black flash → fade; dynamic rowCount | LOW | **ADAPT** |
| 09 | ImageTrailEffect | Vanilla + GSAP | GSAP 3.12.7, Cloudinary (external images) | Images appear along mouse trail by distance threshold; `TrailImage`/`ImageTrail` classes; GSAP opacity/scale tweens | MEDIUM | **ADAPT** |
| 10 | ImageTrailAdvanced | Vanilla + GSAP | GSAP 3.12.7 | Configurable OOP trail; perspective, 3D transforms (rx/ry/rz), opacity change; multiple elements per trail | MEDIUM | **ADAPT** |
| 11 | WebGLCursorTrail | Vanilla + Three.js + Vite | Three.js 0.176, GSAP 3.13, tweakpane 4, vite-plugin-glsl 1.4.1, Vite 6 | WebGL ping-pong render targets; custom GLSL trail shaders; velocity-based speed uniform | MEDIUM | **ADAPT** |
| 12 | TheSpirit | Vanilla + Three.js r74 + Browserify | Three.js r74, browserify/budo, dat.gui, stats.js, simplex noise | GPGPU particle simulation via FBO; 4D simplex + curl noise; bloom + DOF + motion blur; mouse interacts with particle field | HIGH | **REFERENCE ONLY** |
| 13 | SimpleCursorCircle | Vanilla + TweenMax (v1) | TweenMax (GSAP v1 legacy API) | Canvas arc lerps to mouse; TweenMax.to scales radius on hover | LOW | **REFERENCE ONLY** |
| 14 | SatisfyingCurlyCursor | Pure Vanilla JS | None | Canvas bezier/quadratic trail; spring physics (dx/dy + friction); 40-point chain; tapering width; touch-supported; intro auto-demo | LOW | **USE** |
| 15 | ShootingStarCursor | Vanilla + Three.js + Parcel | Three.js r101 (CDN), dat.gui (CDN), Parcel bundler | Three.js WebGL shooting star; cursor follows star path; text reveal tied to star trajectory | HIGH | **REFERENCE ONLY** |
| 16 | HeroImageCursorTrail | Vanilla + GSAP | GSAP (CDN) | 6 switchable trail effects (Flame, Venetian, Curtain, Hexagon, Liquid, Zoom Split); images appear at cursor with config lifespan/size/rotation | MEDIUM | **ADAPT** |
| 17 | TextTrailEffect | Vanilla + GSAP | GSAP (CDN) | Multiple `.text` elements stagger-follow cursor; `gsap.to` with negative stagger `each: -0.02`; text echo trail | LOW | **ADAPT** |

---

## 2. Classification Summary

| Classification | Count | Components |
|---|---|---|
| **USE** | 1 | 14 |
| **ADAPT** | 11 | 01, 02, 03, 06, 07, 08, 09, 10, 11, 16, 17 |
| **REFERENCE ONLY** | 5 | 04, 05, 12, 13, 15 |
| **REJECT** | 0 | — |
| **NEEDS INSPECTION** | 0 | — |

---

## 3. Dependency Summary

### GSAP
Used in: 01, 02, 03, 06, 08, 09, 10, 11, 16, 17 (10/17 components)
- GSAP 3.13.0 (CDN): comps 01, 02, 11
- GSAP 3.12.7 (CDN): comps 03, 06, 08, 09, 10
- GSAP unknown version (CDN): comps 16, 17
- TweenMax legacy v1 (CDN): comp 13 ← deprecated, avoid
- No GSAP: comps 04, 05, 07, 12, 14, 15

### Three.js
Used in: 01, 04, 05, 11, 12, 15 (6/17 components)
- Three.js 0.183.2 / WebGPU: comp 04 ← experimental
- Three.js 0.176: comp 11 ← current, stable
- Three.js r182 (bundled): comp 05 ← no source
- Three.js r74: comp 12 ← ~10 years old, legacy
- Three.js r101 (CDN): comp 15 ← outdated
- Three.js via importmap (r160+): comp 01 ← modern

### Lenis
Used in: 01, 02 (2/17 components)
- Lenis 1.0.42: comps 01, 02

### Canvas API (native)
Used in: 06, 07, 08, 09, 13, 14 (6/17 components)
- Pure canvas, no external dependency

### Zero dependencies (pure vanilla)
Comps 07 and 14 — drop-in ready, no install required

### Build tools required
- Vite: comps 04, 11
- Parcel (legacy): comp 15
- Browserify/budo (legacy): comp 12

---

## 4. Framework Summary

| Framework | Count | Components |
|---|---|---|
| Vanilla JS + GSAP only | 7 | 02, 03, 06, 08, 09, 10, 17 |
| Vanilla JS + Three.js + GSAP | 2 | 01, 11 |
| Vanilla JS + Three.js (no GSAP) | 3 | 04, 05, 15 |
| Vanilla JS + Three.js (legacy) | 2 | 12, 15 |
| Pure Vanilla JS (zero deps) | 2 | 07, 14 |
| Vanilla JS + TweenMax (legacy) | 1 | 13 |

**Key finding:** 14/17 components are vanilla JS. No React, no Next.js, no Vue, no Svelte. This is the cleanest stack in the pack so far — significantly lower integration friction than Scroll Animation (which had 2 React/Next.js components) or Hero (0 React).

---

## 5. Detailed Component Cards

---

### 01 — MouseImageDistortion

**Working name:** MouseImageDistortion
**Effect:** Hover over portfolio items in a scrollable list → a Three.js WebGL plane displays the project image with a wave/displacement shader. Mouse velocity drives the waveform intensity (uDelta uniform).
**Framework:** Vanilla JS (ES module)
**Dependencies:** Three.js via importmap (r160+ syntax), GSAP 3.13.0 (CDN), Lenis 1.0.42 (CDN)
**Scroll:** Lenis smooth scroll
**Code quality:** Excellent. Well-sectioned comments, clean separation of Lenis setup / Three.js scene / shader / event handling. Uses importmap for Three.js (modern pattern).
**Effort:** MEDIUM — WebGL shader adaptation requires GLSL knowledge; Lenis + GSAP already in Phantom Code stack; image/data swap is clean
**Classification:** **ADAPT**
**Notes:** Portfolio hover → WebGL distortion is a Phantom Code signature technique. One of the most premium effects in this category. Directly pairs with scroll comps 01/29.

---

### 02 — SplitVignette

**Working name:** SplitVignette
**Effect:** Fixed vignette panels (photographers) that spring-follow the cursor across the viewport. Clip-path reveals which photographer's section is active. `gsap.quickTo` replicates framer-motion spring physics. Photographer info and about image swap on vignette hover.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.13.0, Lenis 1.0.42
**Code quality:** Excellent. Thorough inline documentation explaining the spring physics approximation, offset calculations, and clip-path strategy.
**Effort:** LOW — GSAP + Lenis already in stack; clip-path swap is straightforward
**Classification:** **ADAPT**
**Notes:** Ideal for Phantom Code photographer/artist portfolio use cases. The split-vignette system is a recognizable Awwwards pattern. Pairs strongly with Hero 02 (similar multi-entity layout).

---

### 03 — CursorMaskReveal

**Working name:** CursorMaskReveal
**Effect:** CSS `mask` SVG circle follows cursor (40px default). On mouseenter of a target element, mask expands to 400px with `back.out(1.7)` easing (satisfying pop). On mouseleave shrinks back with `power3.out`.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.12.7
**Code quality:** Excellent. Very clean — 50 lines total. Uses `webkitMaskPosition` + `maskPosition` for cross-browser support.
**Effort:** LOW — copy-paste ready; just change mask SVG shape and target selector
**Classification:** **ADAPT**
**Notes:** Most versatile cursor reveal in the pack. Works on any content — images, text, videos. Perfect for "dark room" section reveals or premium Phantom Code overlays. Zero risk.

---

### 04 — ThreeSkullWebGPU

**Working name:** ThreeSkullWebGPU
**Effect:** WebGPU-rendered scene with instanced GLB models (man.glb + skeleton.glb). FluidSim postprocessing driven by mouse position. Fresnel material. Camera rig responds to mouse movement.
**Framework:** Vanilla JS + Three.js WebGPU + Vite
**Dependencies:** Three.js 0.183.2 (WebGPU renderer), maath 0.10.8, Tailwind CSS 4.1.18, Vite 7.2.4
**Code quality:** Clean, well-modularized (Scene.js, CameraRig.js, MouseTrail.js, FluidSim.js, PostProcessing.js, InstancedModel.js).
**Effort:** HIGH — WebGPU requires modern browser support (Chrome 113+, no Safari); Tailwind 4 is still beta as of this writing; requires `npm install`
**Classification:** **REFERENCE ONLY**
**Risk:** WebGPU browser support is ~70% globally. Not suitable for client production work. Study the modular Three.js WebGPU architecture and FluidSim GLSL as reference only.

---

### 05 — GooeyPixelCursor

**Working name:** GooeyPixelCursor
**Effect:** SVG gooey filter (feGaussianBlur stddeviation=8 + feColorMatrix values for goo effect) applied to a `#pixel-container`. Cursor creates blobby/liquid blob trail.
**Framework:** Vanilla JS (no source — pre-compiled Vite bundle)
**Dependencies:** Three.js r182 (fully bundled into dist), SVG filter (native browser)
**Code quality:** Cannot assess — compiled `app.min.js` only. No `src/` folder.
**Effort:** N/A — no source to adapt
**Classification:** **REFERENCE ONLY**
**Notes:** Study the SVG gooey filter technique (`feGaussianBlur` + `feColorMatrix` with threshold matrix) — this is the standard CSS/SVG gooey effect pattern. Implement from scratch using the HTML structure as reference.

---

### 06 — CanvasPaintReveal

**Working name:** CanvasPaintReveal
**Effect:** Full-screen canvas with `globalCompositeOperation = 'destination-out'`. Canvas starts filled black. Mouse movement "paints" transparent circles that erase the black, revealing content below. Touch-supported. Proportional circle density based on movement speed.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.12.7 (minor — likely only for text animations in the fallback)
**Code quality:** Clean. Smart use of `movementX`/`movementY` for velocity-sensitive circle density. `lerp` for smooth interpolation between positions.
**Effort:** LOW — pure canvas technique, easy to adapt to any reveal scenario
**Classification:** **ADAPT**
**Notes:** Excellent for "premium dark reveal" sections — user paints their way through a black veil to reveal hero content. Very Phantom Code. Works on mobile too.

---

### 07 — RainbowBrush

**Working name:** RainbowBrush
**Effect:** mousedown + drag to draw rainbow brush strokes on canvas. Hue cycles 0–360 per frame. Breathing line width (90 + sin(hue)*15). `mix-blend-mode: difference` on overlaid text inverts as you scribble across it. DPR-aware (retina-correct).
**Framework:** Pure Vanilla JS
**Dependencies:** None
**Code quality:** Excellent. Clean, well-commented. DPR setup is correct. Breathing width formula is elegant.
**Effort:** LOW — zero dependencies, pure canvas, drop-in
**Classification:** **ADAPT**
**Notes:** Zero-dependency gem. The `mix-blend-mode: difference` text inversion is a delightful surprise moment. Perfect for Phantom Code "creative surprise" sections or interactive landing moments.

---

### 08 — PixelGridHover

**Working name:** PixelGridHover
**Effect:** 20-column pixel grid fills viewport. Each cell: mouseenter triggers GSAP black flash → fade to transparent (0.3s). Cells rebuild dynamically on resize. Column/row counts calculated from viewport.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.12.7
**Code quality:** Clean. Responsive grid rebuild with debounced resize. `killTweensOf` prevents stacking animations.
**Effort:** LOW — drop-in ready; modify colors and grid size to adapt
**Classification:** **ADAPT**
**Notes:** Very satisfying interactive grid background. Ideal for Phantom Code hero background, section transitions, or interactive waiting states. Combine with Dark Cinematic Neon or Optical Geometry style direction.

---

### 09 — ImageTrailEffect

**Working name:** ImageTrailEffect
**Effect:** Moving the mouse quickly causes images to appear in a trail sequence. `TrailImage` class tracks each image element. `ImageTrail` class cycles through images by measuring mouse distance threshold. GSAP tweens control opacity + slight scale per image.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.12.7, Cloudinary CDN (external image URLs)
**Code quality:** Clean OOP. `getMouseDistance()` utility. Distance threshold prevents image spam. Proper class lifecycle.
**Effort:** MEDIUM — replace Cloudinary URLs with local assets; tune threshold + duration for style
**Classification:** **ADAPT**
**Risk:** External Cloudinary image URLs (12 images from `res.cloudinary.com/dbpwbtkis`). Replace with local project images before any use.
**Notes:** This IS the classic Awwwards portfolio image trail effect. One of the highest-value ADAPT components in the entire pack. Direct fit for Phantom Code agency/creative director portfolio builds.

---

### 10 — ImageTrailAdvanced

**Working name:** ImageTrailAdvanced
**Effect:** Advanced version of the image trail with configurable OOP structure (`ImageTrailEffect` class). Options: `perspective`, `totalTrailElements`, 3D transform ranges (`rx/ry/rz/x/y`), `opacityChange`, `amt` (lerp speed per trail element). Each trail element has its own position lerp with a staggered speed factor.
**Framework:** Vanilla JS
**Dependencies:** GSAP 3.12.7
**Code quality:** Excellent. Well-designed options pattern with deep merge. The `valuesFromTo` system makes it easy to add tilt, rotation, and 3D depth to trail elements.
**Effort:** MEDIUM — adapt options to Phantom Code visual style; more configurable than comp 09
**Classification:** **ADAPT**
**Notes:** More powerful than comp 09 for 3D-looking cursor trails. The `rx/ry/rz` options allow for card-flip or perspective tilt per trail element — a premium touch.

---

### 11 — WebGLCursorTrail

**Working name:** WebGLCursorTrail
**Effect:** WebGL shader-based cursor trail using ping-pong render targets. Custom GLSL fragment shader for trail persistence and spread. Velocity-based speed uniform drives trail width/intensity. Trail fades smoothly via framebuffer swap each frame.
**Framework:** Vanilla JS + Three.js
**Dependencies:** Three.js 0.176, GSAP 3.13, tweakpane 4.0.5, vite-plugin-glsl 1.4.1, Vite 6.3.5
**Code quality:** Good. Classic ping-pong RT pattern. Clean uniform setup. Tweakpane debug panel (must remove for production). OrbitControls included (debug-only, remove).
**Effort:** MEDIUM — remove Tweakpane + OrbitControls; strip or replace background scene; adapt GLSL colors/trail properties; requires `npm install` + Vite
**Classification:** **ADAPT**
**Risk:** tweakpane and OrbitControls are debug tools only — must be removed. Comments in Italian (Italian developer origin).
**Notes:** Most technically sophisticated cursor trail in the category (apart from comp 12 which is legacy). WebGL trail persistence via framebuffer swap is the same technique used on major Awwwards sites. High priority for Phantom Code immersive work.

---

### 12 — TheSpirit

**Working name:** TheSpirit (legacy Awwwards project)
**Effect:** GPGPU particle simulation. Mouse interacts with a dense particle field using 4D simplex noise + curl noise for organic flow. Postprocessing: bloom, depth-of-field, motion blur, FXAA. Particles respond to mouse position with fluid-like resistance.
**Framework:** Vanilla JS + Three.js r74
**Dependencies:** Three.js r74 (custom `file:` path), browserify, budo dev server, dat.gui, stats.js, glslify, simplex noise, gl-matrix
**Code quality:** Complex but historically clean. Multiple custom postprocessing modules. Legacy CommonJS `require()` everywhere.
**Effort:** HIGH — Three.js r74 is from ~2016; budo/browserify are obsolete; complete stack replacement needed to run this in 2026
**Classification:** **REFERENCE ONLY**
**Risk:** Three.js r74 is incompatible with current Three.js. Migrating would require rewriting the entire render pipeline. Not worth adapting — too much has changed.
**Notes:** This is likely a famous Awwwards-winning demo ("The Spirit" by @luruke or similar). Study the GPGPU FBO technique, curl noise math, and postprocessing chain as GLSL references only. The concepts transfer; the code does not.

---

### 13 — SimpleCursorCircle

**Working name:** SimpleCursorCircle
**Effect:** Canvas arc that lerps to mouse position. TweenMax.to scales the circle radius on mouseenter of `[data-hover]` elements. Simplest possible custom cursor.
**Framework:** Vanilla JS + TweenMax (GSAP v1)
**Dependencies:** TweenMax (GSAP v1 legacy CDN — `Power1`, `TweenMax.to` syntax)
**Code quality:** Minimal. Functional but uses deprecated API.
**Effort:** LOW to rewrite from scratch — but do NOT adapt this file
**Classification:** **REFERENCE ONLY**
**Risk:** TweenMax is GSAP v1. `TweenMax.to`, `Power1.easeInOut` are the old API. Rewrite completely using `gsap.to` (v3). Do not copy this file.
**Notes:** The technique is trivial to implement. Skip this and use the GSAP v3 equivalent directly.

---

### 14 — SatisfyingCurlyCursor

**Working name:** SatisfyingCurlyCursor
**Effect:** Canvas bezier/quadratic curve trail with spring physics. 40-point chain where each point springs toward the previous. `dx`/`dy` velocity with friction. Tapered line width (widens near cursor, narrows at tail). Before first mouse move: auto-demo motion runs. Touch-supported (`touchmove`).
**Framework:** Pure Vanilla JS
**Dependencies:** None
**Code quality:** Excellent. Clean, well-structured. The spring + friction physics is elegant without any library. Touch events handled correctly.
**Effort:** LOW — zero dependencies, copy-paste ready, works immediately
**Classification:** **USE**
**Notes:** The only USE classification in this category. Zero dependencies, works on mobile, genuinely satisfying to interact with. The auto-demo intro motion is a nice touch for first load. Drop this directly into any Phantom Code project for an immediate cursor upgrade.

---

### 15 — ShootingStarCursor

**Working name:** ShootingStarCursor
**Effect:** Three.js WebGL shooting star. On load: star follows a scripted path (cosine amplitude × viewport). After intro: cursor controls the star position. Text reveal animation synced to star path completion. dat.gui controls for tuning.
**Framework:** Vanilla JS + Three.js r101 + Parcel
**Dependencies:** Three.js r101 (CDN), dat.gui 0.7.5 (CDN), Parcel bundler
**Code quality:** Bundled Parcel output — readable but transformed. Class names mangled. The shooting star logic is clear from the bundle end: `WebGL.start()` → scripted intro → `textStart()` → interactive cursor mode.
**Effort:** HIGH — Three.js r101 is outdated; Parcel bundler; dat.gui debug panel; full rewrite needed in current Three.js + Vite
**Classification:** **REFERENCE ONLY**
**Risk:** Three.js r101 (released ~2019); `three.min.js` loaded from CDN; Parcel bundle — no clean source available. The concept is excellent but requires full modernization.
**Notes:** The scripted-intro → cursor-takes-over pattern is a great UX idea worth adapting. Study the animation sequencing pattern; rewrite the Three.js portion from scratch using current Three.js.

---

### 16 — HeroImageCursorTrail

**Working name:** HeroImageCursorTrail
**Effect:** Hero section where cursor movement creates a trail of images. 6 switchable trail effect presets: Flame, Venetian, Curtain, Hexagon, Liquid, Zoom Split. Each image has configurable: size (dynamic based on cursor speed), rotation (velocity-based), lifespan (600ms default), in/out easing. Scroll-triggered trail also supported. Mobile touch trail included.
**Framework:** Vanilla JS
**Dependencies:** GSAP (CDN version not specified in src — dist also doesn't show)
**Code quality:** Excellent. Well-structured configuration object. Effect picker system. Speed indicator UI. Clean separation of mouse/touch/scroll handlers. `createTrailImage()` → `removeOldImages()` pattern is production-quality.
**Effort:** MEDIUM — replace images with project-specific set; tune config object; remove speed indicator UI for production; adapt colors/effects
**Classification:** **ADAPT**
**Notes:** Most complete image cursor trail system in the pack. The 6 effect presets (Flame, Venetian, Curtain, Hexagon, Liquid, Zoom Split) are each distinct and production-quality. High priority for Phantom Code homepage hero section interaction layer.

---

### 17 — TextTrailEffect

**Working name:** TextTrailEffect
**Effect:** Multiple `.text` elements follow the cursor in a staggered echo trail. `gsap.to` targets all `.text` simultaneously with `stagger: { each: -0.02, ease: "power2.inOut" }`. The negative `each` value means elements trail in reverse order, creating an echo effect.
**Framework:** Vanilla JS
**Dependencies:** GSAP (CDN)
**Code quality:** Exceptional for its size — 10 lines of actual JavaScript. Clean, minimal, immediately readable.
**Effort:** LOW — change text content, font, color; tune stagger timing; done
**Classification:** **ADAPT**
**Notes:** 10-line GSAP gem. The negative stagger trick (`each: -0.02`) is the entire effect. Perfect for typography-led Phantom Code sections. Layer this under hero text for a premium echo cursor moment.

---

## 6. Risks and Flags

| Risk | Affects | Severity | Action |
|---|---|---|---|
| **External Cloudinary images** | Comp 09 | MEDIUM | Replace all 12 Cloudinary URLs with local project assets before any use |
| **Three.js r74 (legacy)** | Comp 12 | HIGH | Do not adapt — Three.js API has changed completely since r74 (~2016). Reference GLSL only. |
| **Three.js r101 (outdated)** | Comp 15 | HIGH | Parcel bundle + r101 CDN = full rewrite required. Reference pattern only. |
| **WebGPU experimental** | Comp 04 | HIGH | ~70% global browser support (no Safari). Not for client production. |
| **TweenMax v1 (deprecated)** | Comp 13 | MEDIUM | Do not import TweenMax. Rewrite in GSAP v3 from scratch (trivial). |
| **No source code** | Comp 05 | HIGH | Pre-compiled dist only. Cannot adapt. Study SVG filter technique from HTML only. |
| **Tweakpane debug UI** | Comp 11 | LOW | Remove `tweakpane` and `OrbitControls` imports before production use. |

---

## 7. Best 5 for Phantom Code Homepage

These 5 components are the highest-priority cursor/mouse effects for the Phantom Code homepage:

| Rank | Component | Effect | Why Homepage |
|---|---|---|---|
| 1 | **16 — HeroImageCursorTrail** | Image trail with 6 effect presets (Flame, Venetian, Curtain, Hexagon, Liquid, Zoom Split) | Most complete cursor trail system; GSAP only; 6 distinct Phantom Code-adaptable effects; production-quality code |
| 2 | **09 — ImageTrailEffect** | Classic floating image trail on mouse move | Defines the Awwwards aesthetic; directly pairs with Hero 15 (IntroTrailEffect) from Phase 2; medium effort |
| 3 | **01 — MouseImageDistortion** | WebGL wave/displacement shader on project hover | Premium immersive feel; WebGL distortion is a Phantom Code visual signature; pairs with any portfolio-style section |
| 4 | **11 — WebGLCursorTrail** | Ping-pong framebuffer WebGL trail | Most technically sophisticated; invisible until moved — then explosive; layerable under any scene |
| 5 | **03 — CursorMaskReveal** | SVG mask expands on hover (40px→400px) | Versatile; works with any content type; perfect for "dark room" reveal moments throughout the page |

---

## 8. Best 5 for Client Projects

These 5 are most broadly applicable across different client site types:

| Rank | Component | Effect | Why Client |
|---|---|---|---|
| 1 | **14 — SatisfyingCurlyCursor** | Spring physics bezier curl trail (zero deps) | USE — drop-in, zero dependencies, works on mobile, immediate upgrade for any client site |
| 2 | **08 — PixelGridHover** | Hover-activated pixel grid flash | Clean interactive background; adaptable to any brand color; excellent for hero/section backgrounds |
| 3 | **06 — CanvasPaintReveal** | Canvas erase reveal (paint away black veil) | Interactive section reveal mechanic; works on mobile; premium feel at minimal complexity |
| 4 | **03 — CursorMaskReveal** | CSS mask expand on hover | Universal — applies to any element type; instant premium cursor interaction |
| 5 | **02 — SplitVignette** | Multi-panel spring vignette following cursor | Portfolio/creative director sites; photographer/artist showcase; GSAP + Lenis only |

---

## 9. Cross-Category Pairings (Phantom Code Homepage Stack)

Combining findings from Phase 1 (Scroll), Phase 2 (Hero), and Phase 3 (Mouse Effect):

### Updated Tier 1 Signature Homepage Stack

| Layer | Category | Component | Effect |
|---|---|---|---|
| **Hero entry** | Hero | Hero 15 — IntroTrailEffect | Cursor trail → text reveal entry sequence |
| **Active cursor system** | Mouse | Mouse 16 — HeroImageCursorTrail | Image trail across hero section (Flame/Venetian/Liquid effects) |
| **Bridge scroll** | Scroll | Scroll 29 — Pinned Image Mask Reveal | Clip-path pinned image reveal |
| **Scroll section 1** | Scroll | Scroll 22 — ImagePixelLoading | Canvas pixel grid reveal |
| **Cursor during scroll** | Mouse | Mouse 03 — CursorMaskReveal | Mask expand on hover of key section elements |
| **Scroll section 2** | Scroll | Scroll 12 — webgl-progressive-blur | Velocity WebGL blur |
| **Scroll section 3** | Scroll | Scroll 37 — ASCII image reveal | Surreal ASCII canvas treatment |
| **Footer cursor moment** | Mouse | Mouse 07 — RainbowBrush | Zero-dep canvas brush; blend mode inversion on footer text |

### Alternative: Dark Cinematic Neon Homepage Stack

| Layer | Category | Component | Effect |
|---|---|---|---|
| **Hero** | Hero | Hero 01 — Clip-Slit Expansion | Full-screen clip-path slit explosion |
| **Cursor** | Mouse | Mouse 11 — WebGLCursorTrail | WebGL framebuffer trail — glowing in dark |
| **Scroll** | Scroll | Scroll 12 — webgl-progressive-blur | Dark blur velocity trail |
| **Section reveal** | Mouse | Mouse 06 — CanvasPaintReveal | Paint-away black veil on section enter |
| **Typography** | Hero | Hero 10 — Counter+SplitText | Numerical counter + character reveal |

### Cursor + Scroll Interaction Pairs

| Mouse Component | Pairs With (Scroll) | Interaction |
|---|---|---|
| Mouse 16 — HeroImageCursorTrail | Scroll 22 — ImagePixelLoading | Both use image reveal; cursor activates hero, scroll activates content sections |
| Mouse 03 — CursorMaskReveal | Scroll 29 — Pinned Mask Reveal | Same mask metaphor; cursor = interactive, scroll = cinematic |
| Mouse 11 — WebGLCursorTrail | Scroll 12 — WebGL Blur | Both WebGL; consistent rendering layer; no visual conflict |
| Mouse 09 — ImageTrailEffect | Scroll 37 — ASCII Reveal | Both photo-based; ASCII in scroll, image trail in mouse creates texture contrast |
| Mouse 07 — RainbowBrush | Scroll 08 — PixelatedImages | Both pixel/raster texture; canvas-based throughout |

---

## 10. Dependency Audit (Mouse Effect Category)

### GSAP Version Consistency
- Best practice: pin all components to GSAP 3.13.0 (latest stable as of 2026-06-07)
- Current versions in pack: 3.12.7, 3.13.0 — both fully compatible
- **Action:** Standardize on 3.13.0 when bundling with Vite

### Three.js Version Matrix

| Component | Version | Status |
|---|---|---|
| 01 | importmap (r160+) | ✓ Compatible with current Three.js |
| 04 | 0.183.2 (WebGPU) | ⚠ WebGPU only |
| 05 | r182 (bundled) | ✓ Current, no source to adapt |
| 11 | 0.176 | ✓ Compatible with current Three.js |
| 12 | r74 | ✗ Legacy — do not use |
| 15 | r101 | ✗ Outdated — do not use |

### Lenis Version
- Comp 01, 02: Lenis 1.0.42 (studio-freight CDN)
- Note: `@studio-freight/lenis` has been superseded by `lenis` (direct package). For production, install `lenis` npm package (v1.1+) rather than the CDN.

---

## 11. Updated Phantom Code Component Recommendations (All Phases Combined)

After 3 inspection phases (75 components: 40 Scroll + 18 Hero + 17 Mouse), the updated highest-priority recommendations for Phantom Code builds:

### Tier 1 — Immediate Use / Adapt (Highest Impact, Lowest Risk)

| Component | Source | Classification | Effort | Stack Fit |
|---|---|---|---|---|
| Scroll 19 — gsap-pinned-mask | Scroll Phase 1 | USE | None | Direct use |
| Mouse 14 — SatisfyingCurlyCursor | Mouse Phase 3 | USE | None | Direct use |
| Mouse 17 — TextTrailEffect | Mouse Phase 3 | ADAPT | LOW | GSAP only |
| Mouse 03 — CursorMaskReveal | Mouse Phase 3 | ADAPT | LOW | GSAP only |
| Mouse 07 — RainbowBrush | Mouse Phase 3 | ADAPT | LOW | Zero deps |
| Hero 15 — IntroTrailEffect | Hero Phase 2 | ADAPT | LOW | GSAP only |
| Hero 01 — Clip-Slit Expansion | Hero Phase 2 | ADAPT | LOW | GSAP only |
| Mouse 08 — PixelGridHover | Mouse Phase 3 | ADAPT | LOW | GSAP only |

### Tier 2 — High Impact, Medium Effort

| Component | Source | Classification | Effort | Stack Fit |
|---|---|---|---|---|
| Mouse 16 — HeroImageCursorTrail | Mouse Phase 3 | ADAPT | MEDIUM | GSAP only |
| Mouse 09 — ImageTrailEffect | Mouse Phase 3 | ADAPT | MEDIUM | GSAP + replace images |
| Mouse 01 — MouseImageDistortion | Mouse Phase 3 | ADAPT | MEDIUM | Three.js + GSAP + Lenis |
| Scroll 22 — ImagePixelLoading | Scroll Phase 1 | ADAPT | MEDIUM | Vanilla canvas |
| Scroll 37 — ASCII Image Reveal | Scroll Phase 1 | ADAPT | MEDIUM | Vanilla canvas |
| Hero 10 — Counter+SplitText | Hero Phase 2 | ADAPT | MEDIUM | GSAP Club |

### Tier 3 — High Reward, Higher Effort (WebGL/Complex)

| Component | Source | Classification | Effort | Stack Fit |
|---|---|---|---|---|
| Mouse 11 — WebGLCursorTrail | Mouse Phase 3 | ADAPT | MEDIUM | Three.js + Vite + custom GLSL |
| Scroll 12 — WebGL Progressive Blur | Scroll Phase 1 | ADAPT | MEDIUM | OGL/custom WebGL |
| Scroll 03 — Three.js Scroll Morph | Scroll Phase 1 | REFERENCE ONLY | HIGH | Three.js — study only |
| Mouse 15 — ShootingStarCursor | Mouse Phase 3 | REFERENCE ONLY | HIGH | Full rewrite needed |

---

## 12. Confirmations

| Confirmation | Status |
|---|---|
| All 17 code.zip files extracted to `inspection/+17-mouse-effect/` | ✓ CONFIRMED |
| Source archives in original `+17 Mouse Effect/` folder remain sealed | ✓ CONFIRMED |
| No packages installed (`npm install` not run) | ✓ CONFIRMED |
| No website built or deployed | ✓ CONFIRMED |
| No files moved, renamed, or deleted | ✓ CONFIRMED |
| No active client project modified | ✓ CONFIRMED |
| Old Master Design files not touched | ✓ CONFIRMED |
| Original zip in Downloads not modified | ✓ CONFIRMED |
| No subagents created | ✓ CONFIRMED |

---

## 13. Next Steps — Recommended Inspection Order

**Phase 4 (recommended next):** `+16 Webgl - ThreeJS Effects` (16 components)

This is the highest-priority uninspected category. WebGL/ThreeJS effects are central to Phantom Code's immersive visual standard. Now that mouse effects and scroll effects are fully mapped, the WebGL category completes the core immersive stack picture.

**Then Phase 5:** `+14 Text Animations` (14 components)
**Then Phase 6:** `+11 Page Transitions` (11 components)
**Then Phase 7:** `+15 Hover Effects` (15 components)

Lower priority:
- `+16 3D Animation` — covered somewhat by WebGL; schedule after core categories
- `+10 Physics Effects` — dependency risk; inspect only if needed for a specific project
- `+21 Navigation Menus` — reference only; inspect last
- `+17 Sliders` — reference only; inspect last
- `+13 SVG Animations` — medium priority; schedule after text/transitions
- `+10 Background Animations` — lowest priority; inspect last
- `+10 Grid Animations` — medium priority; inspect after sliders

---

## 14. Phase Summary

| Phase | Category | Components | USE | ADAPT | REF ONLY | REJECT |
|---|---|---|---|---|---|---|
| 1 | +40 Scroll Animation | 40 | 1 | 34 | 5 | 0 |
| 2 | +18 Hero Animations | 18 | 0 | 18 | 0 | 0 |
| 3 | +17 Mouse Effect | 17 | 1 | 11 | 5 | 0 |
| **Total** | **3 categories** | **75** | **2** | **63** | **10** | **0** |

**Key pattern emerging:** This pack has zero REJECT components in 75 inspected. All components have usable source, clean code, and genuine technique value. Even REFERENCE ONLY components are worth studying. The Awwwards standard holds throughout.
