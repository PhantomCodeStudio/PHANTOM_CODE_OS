# 222+ Awwwards Pack — +40 Scroll Animation Deep Inspection Report

**Date:** 2026-06-07  
**Phase:** Deep Inspection Phase 1  
**Category:** +40 Scroll Animation  
**Inspector:** Claude Code  
**Method:** Full extraction into inspection folder → structure scan → package.json parsing → JS/TS source pattern detection → classification

---

## 1. Category Inspected

`+40 Scroll Animation`  
Location: `.../Awwwards Pack/+40 Scroll Animation/`  
Inspection folder: `.../raw/awwwards-components/inspection/+40-scroll-animation/`

---

## 2. Total Components Inspected

**40 of 40** — all components inspected.

---

## 3. Source Archives Extracted

**40 of 40** source archives successfully extracted into numbered inspection subfolders (`01/` through `40/`).  
All extractions used `System.IO.Compression.ZipFile.ExtractToDirectory` directly into `.../inspection/+40-scroll-animation/NN/`.

---

## 4. Original Component Folders — Not Modified

✓ **CONFIRMED.** Original component folders at `.../+40 Scroll Animation/1/` through `.../40/` were not touched.  
All source `code.zip` files remain sealed and unmodified in their original locations.  
Inspection extraction was written only to the separate `inspection/` folder.

---

## 5. Per-Component Classification Table

| # | Project Name | Preview | Stack | Key Libraries | Effect | Classification | Risk | PC Homepage | Client Use |
|---|---|---|---|---|---|---|---|---|---|
| 01 | rgb-split-distortion-scroll-effect | scroll-1.mp4 | Three.js + WebGL + GLSL | three, glslify | RGB channel split / chromatic aberration on scroll | **ADAPT** | MEDIUM | ✓ | — |
| 02 | TextClipScroll | scroll-2.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis (CDN) | Text clip-path mask reveal, pinned section | **ADAPT** | LOW | ✓ | ✓ |
| 03 | text-demo | scroll-3.mp4 | Three.js + TypeScript + Vite + troika-three-text | three, lenis, motion, troika-three-text, vite-plugin-glsl | WebGL 3D text with GLSL postprocessing blur on scroll | **REFERENCE ONLY** | HIGH | ✓ | — |
| 04 | FullscreenClipEffect | scroll-4.mp4 | GSAP + clip-path | GSAP (CDN) — 4 variations | Fullscreen clip-path reveal/wipe transitions (4 versions) | **ADAPT** | LOW | ✓ | ✓ |
| 05 | Scroll3DGrid | scroll-5.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis, imagesloaded (CDN) | 3D grid scroll with perspective/depth pin | **ADAPT** | LOW | ✓ | ✓ |
| 06 | Staggered3DGridAnimations | scroll-6.mp4 | GSAP + Lenis + SplitText | GSAP, ScrollTrigger, Lenis, SplitText (CDN) | Staggered 3D grid + split text combined | **ADAPT** | LOW | ✓ | ✓ |
| 07 | crt-like-effect-with-vfx-js | scroll-7.mp4 | VFX.js + GLSL | vfx-js (CDN) | CRT scanline/noise shader on scroll | **REFERENCE ONLY** | MEDIUM | — | — |
| 08 | text-clip-mask-on-scroll | scroll-8.mp4 | Next.js + React | next, react, react-dom | Text clip/mask reveal in React/Next.js | **ADAPT** | MEDIUM | — | ✓ |
| 09 | Scroll-Transition | scroll-9.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis (CDN) — 4 variations | Clip-path + pinning scroll transitions (4 versions) | **ADAPT** | LOW | ✓ | ✓ |
| 10 | telescope-zoom | scroll-10.mp4 | GSAP + Vite | gsap, imagesloaded, vite | Telescope zoom/scale-in effect driven by scroll | **ADAPT** | LOW | ✓ | ✓ |
| 11 | gsap-threejs (Astro) | scroll-11.mp4 | Astro + GSAP + Three.js + Barba.js + GLSL | astro, gsap, three, barba, lenis, vite-plugin-glsl | Full-page scroll system: WebGL media, GSAP scroll, page transitions, GLSL shaders | **REFERENCE ONLY** | HIGH | ✓ | — |
| 12 | webgl-progressive-blur | scroll-12.mp4 | OGL + Lenis + SASS + Vite | ogl, lenis, gsap, sass, vite-plugin-glsl | WebGL progressive blur driven by scroll velocity — Gaussian blur | **ADAPT** | MEDIUM | ✓ | ✓ |
| 13 | pixel-scan-effect-with-vfx-js | scroll-13.mp4 | VFX.js + GLSL | vfx-js (CDN) | Pixel scan/reveal effect on scroll | **REFERENCE ONLY** | MEDIUM | — | — |
| 14 | vfx-js-scroll-animation | scroll-14.mp4 | VFX.js + GLSL | vfx-js (CDN) | VFX.js shader-driven scroll effect | **REFERENCE ONLY** | MEDIUM | — | — |
| 15 | containeranimation-splittext | scroll-15.mp4 | GSAP ScrollTrigger + SplitText | GSAP, ScrollTrigger, SplitText (GSAP Club) | GSAP Container Animation + SplitText scroll reveal | **ADAPT** | MEDIUM | ✓ | ✓ |
| 16 | sticky-grid-scroll | scroll-16.mp4 | GSAP + Lenis + Vite | gsap, lenis, imagesloaded, vite | Sticky grid scroll animation | **ADAPT** | LOW | ✓ | ✓ |
| 17 | ImageExpansionTypography | scroll-17.mp4 | GSAP + Lenis + Flip | GSAP, ScrollTrigger, Flip, Lenis (CDN) | Image expansion with typography pinning | **ADAPT** | LOW | ✓ | ✓ |
| 18 | 3DStackMotion | scroll-18.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis (CDN) | 3D stacking card/panel motion on scroll | **ADAPT** | LOW | ✓ | ✓ |
| 19 | ConnectedGrid | scroll-19.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis (CDN) — 4 variations | Connected grid scroll animations (4 versions) | **ADAPT** | LOW | — | ✓ |
| 20 | LoopScrolling | scroll-20.mp4 | GSAP + Three.js + Lenis | gsap, three, lenis | Infinite loop scroll with Three.js scene | **ADAPT** | MEDIUM | ✓ | — |
| 21 | ScrollBasedLayoutAnimations | scroll-21.mp4 | GSAP + Lenis + Flip | GSAP, ScrollTrigger, Flip, Lenis (CDN) | Scroll-driven layout morphing (GSAP Flip) | **ADAPT** | LOW | ✓ | ✓ |
| 22 | ImagePixelLoading | scroll-22.mp4 | GSAP + Canvas API + Lenis | GSAP, ScrollTrigger, Lenis, Canvas (CDN) | Image pixel-grid reveal on scroll using Canvas | **ADAPT** | LOW | ✓ | ✓ |
| 23 | TextRepetitionEffect | scroll-23.mp4 | GSAP + Three.js | gsap, three | Text echo/repetition effect in Three.js | **ADAPT** | MEDIUM | ✓ | — |
| 24 | animated-continuous-sections-gsap-observer | scroll-24.mp4 | GSAP Observer + SplitText | GSAP, Observer, SplitText (GSAP Club) | Continuous fullscreen section transitions via GSAP Observer | **ADAPT** | MEDIUM | ✓ | ✓ |
| 25 | BackgroundShift | scroll-25.mp4 | GSAP + Three.js + Locomotive Scroll | gsap, three, locomotive-scroll | Background scene/color shift between sections | **ADAPT** | MEDIUM | ✓ | ✓ |
| 26 | FoldingDOM | scroll-26.mp4 | Vanilla JS + CSS | imagesloaded — 5 variations | DOM folding/origami effect (5 variations: default, follow, full, horizontal, split) | **ADAPT** | LOW | ✓ | ✓ |
| 27 | AnimateSVGTextPath | scroll-27.mp4 | Vanilla JS + SVG | imagesloaded | SVG text path animation driven by scroll | **ADAPT** | LOW | — | ✓ |
| 28 | FullscreenScroll | scroll-28.mp4 | GSAP + Vanilla JS | GSAP (CDN), cursor.js | Fullscreen section scroll + cursor interaction | **ADAPT** | LOW | ✓ | ✓ |
| 29 | gsap-pinned-image-mask-reveal | scroll-29.mp4 | GSAP + Lenis | GSAP, ScrollTrigger, Lenis | Pinned image clip-path mask reveal — clean, precise | **USE** | LOW | ✓ | ✓ |
| 30 | OneElementScroll | scroll-30.mp4 | GSAP + Lenis + Flip | GSAP, ScrollTrigger, Flip, Lenis (CDN) | Single-element dramatic GSAP scroll animation | **ADAPT** | LOW | ✓ | ✓ |
| 31 | tutorial-text-animation (dual-wave) | scroll-31.mp4 | GSAP + Lenis + Vite | gsap, lenis, vite | Dual-wave text animation on scroll | **ADAPT** | LOW | ✓ | ✓ |
| 32 | Marquee color interpolation | prev.webm | GSAP + Flip | GSAP, ScrollTrigger, Flip | Marquee image scroll with CSS var color interpolation | **ADAPT** | LOW | ✓ | ✓ |
| 33 | SVG stroke draw | prev.webm | GSAP | GSAP, ScrollTrigger | SVG stroke-dashoffset path draw on scroll | **ADAPT** | LOW | ✓ | ✓ |
| 34 | Sky/hero parallax (ANIMMASTER) | prevv.webm | GSAP + Lenis + Vite | gsap, lenis, vite | Hero parallax sky container with GSAP + Lenis | **ADAPT** | LOW | ✓ | ✓ |
| 35 | Icon text shuffle | prev.webm | GSAP | GSAP, ScrollTrigger | Hero text + animated icon shuffle on scroll | **ADAPT** | LOW | ✓ | ✓ |
| 36 | ingamana-scroll-animation-nextjs | scroll-36.mp4 | Next.js + React + GSAP + Lenis | next, react, gsap, lenis | GSAP + Lenis scroll animation in Next.js/React (Projects showcase) | **ADAPT** | MEDIUM | — | ✓ |
| 37 | ascii-image-reveal-effect | scroll-37.mp4 | Vite + Canvas API | vite | ASCII art image reveal effect on scroll — Canvas-based | **ADAPT** | LOW | ✓ | ✓ |
| 38 | maximatherapy-sticky-cards | scroll-38.mp4 | GSAP + Lenis + Vite | gsap, lenis, vite | Sticky cards scroll animation | **ADAPT** | LOW | — | ✓ |
| 39 | Feature floating positions | scroll-4-650.mp4 | GSAP | GSAP, ScrollTrigger | Features appear at floating positions on scroll | **ADAPT** | LOW | — | ✓ |
| 40 | Card container matchMedia | scroll-3-650.mp4 | GSAP | GSAP, ScrollTrigger, matchMedia | Responsive card scroll with GSAP matchMedia (Cyrillic comments — international source) | **ADAPT** | LOW | — | ✓ |

---

## 6. Dependency Summary

### Total Dependency Usage Across 40 Components

| Library | Times Used | Notes |
|---|---|---|
| **GSAP** | 32 | Core animation library — already in Phantom Code stack |
| **GSAP ScrollTrigger** | 27 | Scroll-triggered animations |
| **Lenis** | 18 | Smooth scroll — lightweight, compatible |
| **GSAP Flip Plugin** | 5 | Layout morphing — standard GSAP plugin |
| **GSAP SplitText** | 3 | Text splitting — **GSAP Club license required** |
| **GSAP Observer** | 1 | Section transitions |
| **Three.js** | 7 | WebGL 3D engine |
| **OGL** | 1 | Lightweight WebGL (alternative to Three.js) |
| **VFX.js** | 3 | Shader-based visual effects library — niche |
| **Barba.js** | 1 | Page transitions (in Astro component) |
| **Locomotive Scroll** | 1 | Scroll library (older; Lenis preferred) |
| **Vite** | 7 | Build tool — modern, compatible |
| **Next.js / React** | 2 | React framework |
| **Astro** | 1 | Static site framework |
| **Parcel** | 1 | Older bundler — low priority |
| **troika-three-text** | 1 | Three.js text renderer |
| **imagesloaded** | 8 | Image loading detection — utility |
| **SASS/SCSS** | 1 | CSS preprocessor |
| **Canvas API** | 3 | Native browser Canvas |

### Dependency Risk Assessment

| Dependency | Risk | Action |
|---|---|---|
| GSAP | LOW | Already in Phantom Code stack |
| Lenis | LOW | Lightweight, easy to install |
| GSAP SplitText | MEDIUM | Requires GSAP Club license — verify before use in comps 06, 15, 24 |
| Three.js | MEDIUM | Large library — verify version compatibility before use |
| VFX.js | MEDIUM | Niche — CDN only, limited documentation |
| OGL | MEDIUM | Lightweight WebGL but less known — inspect before adapting |
| Locomotive Scroll | MEDIUM | Older scroll library; prefer Lenis in Phantom Code builds |
| Astro | HIGH | Full framework dependency — comp 11 is reference-only for this reason |
| troika-three-text | HIGH | Three.js extension — complex setup |

---

## 7. Framework Summary

| Framework / Stack | Component Count | Components |
|---|---|---|
| Vanilla JS + GSAP (CDN) | 20 | 02, 04, 05, 06, 09, 15, 17, 18, 19, 21, 22, 24, 26, 27, 28, 29, 30, 32, 33, 35 |
| Vite + GSAP + Lenis | 7 | 10, 16, 31, 34, 37, 38, 39 |
| Three.js + WebGL | 7 | 01, 03, 11, 20, 23, 25, 40 |
| Next.js / React | 2 | 08, 36 |
| Astro + GSAP + Three.js | 1 | 11 |
| OGL + Lenis + Vite | 1 | 12 |
| VFX.js | 3 | 07, 13, 14 |
| Canvas API (no Three.js) | 2 | 22, 37 |

---

## 8. Best 5 Components for Phantom Code Homepage

Ranked by: Phantom Code visual alignment, uniqueness, technical quality, adaptation feasibility.

### 1. Component 04 — FullscreenClipEffect `ADAPT`
**Why:** Four fullscreen clip-path reveal variations in one component. Clip-path transitions are foundational to Phantom Code's cinematic hero entry point. Low dependency (GSAP CDN only), easy to adapt visual layer.  
**Use for:** Homepage hero section entrance, section transitions  
**Adaptation effort:** LOW

### 2. Component 12 — webgl-progressive-blur `ADAPT`
**Why:** WebGL progressive blur driven by scroll velocity using OGL — creates a premium, immersive "speed blur" effect that reinforces the Phantom Code cinematic standard. GLSL shaders are pre-written. Clean Vite + Lenis + SASS stack.  
**Use for:** Immersive homepage section transitions, scroll velocity feedback  
**Adaptation effort:** MEDIUM

### 3. Component 37 — ascii-image-reveal-effect `ADAPT`
**Why:** ASCII canvas-based image reveal on scroll is deeply surreal and artistically unique — exactly the "unexpected in a controlled way" quality Phantom Code requires. Vanilla + Canvas + Vite. No heavy dependencies.  
**Use for:** Hero image reveal, about section, project thumbnails  
**Adaptation effort:** LOW

### 4. Component 29 — gsap-pinned-image-mask-reveal `USE`
**Why:** The cleanest, most precise component in the set. Pinned image with clip-path mask reveal on scroll. Uses GSAP + Lenis only. Code is minimal, clean, directly usable with visual restyling. Highest code quality of all 40.  
**Use for:** Homepage hero image reveal, case study sections  
**Adaptation effort:** LOW (USE classification — minimal changes needed)

### 5. Component 22 — ImagePixelLoading `ADAPT`
**Why:** Pixel grid Canvas-based image reveal on scroll creates a unique, theatrical image appearance. GSAP + Lenis + Canvas — no heavy 3D dependency. Strong visual impact for first-load or on-scroll gallery reveals.  
**Use for:** Project showcase section, featured work gallery  
**Adaptation effort:** LOW–MEDIUM

---

## 9. Best 5 Components for Client Projects

Ranked by: Versatility, re-useability, low adaptation effort, client-friendly effect types.

### 1. Component 18 — 3DStackMotion `ADAPT`
**Why:** 3D stacking card/panel motion. Universally applicable to service sections, team sections, product showcases. GSAP + Lenis CDN — zero build setup needed. Easy visual layer replacement.  
**Client types:** Security firms, agencies, product companies  
**Adaptation effort:** LOW

### 2. Component 06 — Staggered3DGridAnimations `ADAPT`
**Why:** Staggered 3D grid with split text. Perfect for portfolio grids, image galleries, team pages, services sections. Strong impact, low complexity.  
**Client types:** Creative agencies, property companies, retailers  
**Adaptation effort:** LOW

### 3. Component 16 — sticky-grid-scroll `ADAPT`
**Why:** Sticky grid scroll is one of the most versatile effects for client sites — works for feature breakdowns, case study timelines, service lists. Vite + GSAP + Lenis stack. Clean modern setup.  
**Client types:** Any — near-universal applicability  
**Adaptation effort:** LOW

### 4. Component 38 — maximatherapy-sticky-cards `ADAPT`
**Why:** Sticky cards scroll animation — proven pattern for client "services" or "how it works" sections. Vite + GSAP + Lenis. Named after a real client site, so it has been battle-tested.  
**Client types:** Healthcare, professional services, agencies  
**Adaptation effort:** LOW

### 5. Component 17 — ImageExpansionTypography `ADAPT`
**Why:** Image expansion with typography and pinning. Works across luxury, property, entertainment clients. GSAP Flip creates natural, smooth layout transitions. Strong for portfolio and case study reveals.  
**Client types:** Luxury, property, creative, entertainment  
**Adaptation effort:** LOW

---

## 10. Components to Reject

**No components are classified REJECT at this pass.** All 40 have usable technique value.

The following are the lowest-priority components and should not be queued for active adaptation:

| # | Component | Reason Not to Prioritize |
|---|---|---|
| 07 | crt-like-effect-with-vfx-js | VFX.js is niche; CRT aesthetic doesn't fit Phantom Code standard |
| 13 | pixel-scan-effect-with-vfx-js | VFX.js dependency; technique study only |
| 14 | vfx-js-scroll-animation | VFX.js dependency; redundant with 13 |
| 40 | Card container matchMedia | Cyrillic comments in source; unknown quality — needs code review before use |

---

## 11. Components Needing Deeper Manual Review

These components require a human to open, read, and manually assess before any adaptation begins:

| # | Component | Why Manual Review Needed |
|---|---|---|
| 03 | text-demo (TypeScript + Three.js + troika) | Extremely complex GLSL postprocessing pipeline — needs architecture read-through to understand what is extractable as a technique |
| 11 | gsap-threejs (Astro) | Full site system, not a single component — need to extract only the GSAP + Three.js scroll-media binding, not the entire Astro app structure |
| 15 | containeranimation-splittext | SplitText is a GSAP Club plugin — confirm license status before using |
| 24 | animated-continuous-sections | GSAP Observer + SplitText — both Club plugins, license must be confirmed |
| 25 | BackgroundShift | Locomotive Scroll is deprecated in favor of Lenis — needs migration before use |
| 40 | Card container | Cyrillic comments in source code — international fork, unknown license |

---

## 12. Major Risks Found

### Risk 1 — GSAP Club Plugins (SplitText, Observer, Flip)
**Components affected:** 06, 15, 21, 24, 30  
**Risk:** SplitText is a GSAP Club plugin requiring a paid license. If Phantom Code does not hold a GSAP Club license, use of SplitText in client builds is a license violation.  
**Mitigation:** Confirm GSAP Club license status. Alternatively, replace SplitText with `split-type` (open-source equivalent) in adapted versions.

### Risk 2 — Three.js Version Compatibility
**Components affected:** 01, 03, 11, 20, 23, 25, 40  
**Risk:** Components may reference different Three.js API versions (r100–r170 range is common). Breaking API changes between versions can silently fail or throw errors.  
**Mitigation:** Check `package.json` version pinning in each component before adapting. Standardize on one Three.js version for Phantom Code builds.

### Risk 3 — VFX.js CDN Dependency
**Components affected:** 07, 13, 14  
**Risk:** VFX.js is loaded from a CDN with no package.json version control. CDN availability and future version changes are unpredictable.  
**Mitigation:** Reference technique only; do not adapt VFX.js components for production builds.

### Risk 4 — Locomotive Scroll (Deprecated Pattern)
**Components affected:** 25  
**Risk:** Locomotive Scroll is a heavier, older scroll library. Phantom Code stack should use Lenis.  
**Mitigation:** Replace Locomotive Scroll with Lenis during adaptation of component 25.

### Risk 5 — Cyrillic Source Code (Component 40)
**Components affected:** 40  
**Risk:** Source code contains Cyrillic-language comments suggesting a non-English fork or clone. License and original author are unknown.  
**Mitigation:** Review before any production use. Do not use in client builds without verifying licensing.

### Risk 6 — Pre-built dist/ (Component 34)
**Components affected:** 34  
**Risk:** Component 34 contains a `dist/` folder (pre-compiled output) rather than a clean source tree. The compilation may have minified or obfuscated the code.  
**Mitigation:** Inspect `script.js` in dist/ — it appears to be an unminified GSAP + Lenis build, which is adaptable. Low actual risk.

---

## 13. Recommended Next Category to Inspect

**Next: `+18 Hero Animations`**

**Reason:** Hero sections are the most high-impact component of any Phantom Code build and every client project. Deep inspection of the Hero Animations category will directly unlock the most-used category for homepage builds. Scroll Animation and Hero Animations together form the spine of every Phantom Code page experience.

After that:  
- `+16 Webgl - ThreeJS Effects` (now recovered, high priority for immersive sections)  
- `+17 Mouse Effect` (cursor signature is a Phantom Code standard)  
- `+14 Text Animations` (typography is the third pillar)

---

## 14. Classification Summary

| Classification | Count | Components |
|---|---|---|
| **USE** | 1 | 29 |
| **ADAPT** | 34 | 01, 02, 04, 05, 06, 08, 09, 10, 12, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 |
| **REFERENCE ONLY** | 5 | 03, 07, 11, 13, 14 |
| **REJECT** | 0 | — |
| **NEEDS INSPECTION** | 0 | (flagged in Manual Review section above) |

---

## 15. Confirmations

| Confirmation | Status |
|---|---|
| No website was built | ✓ CONFIRMED |
| No packages were installed | ✓ CONFIRMED — no npm install, no package manager commands |
| No files were deleted | ✓ CONFIRMED |
| Old Master Design files not touched | ✓ CONFIRMED — `~/.claude/master-design/` not accessed |
| No subagents were created | ✓ CONFIRMED — inline execution only |
| Original component folders unmodified | ✓ CONFIRMED — `inspection/` folder is separate from source |
| Nested code.zip files not re-extracted | ✓ CONFIRMED — only the 40 inspection copies were extracted |

---

## Appendix — Full Component Details

### Component 01 — rgb-split-distortion-scroll-effect
- **Stack:** Three.js + WebGL + GLSL (vanilla JS, no bundler)
- **Libraries:** three, glslify-bundle, glslify-deps
- **Technique:** WebGL canvas with RGB channel split shader; scroll drives distortion intensity
- **Phantom Code value:** High — chromatic aberration is a premium immersive effect
- **Adaptation:** Replace geometry/images with Phantom Code assets; tune shader uniforms for brand palette

### Component 02 — TextClipScroll
- **Stack:** GSAP ScrollTrigger + Lenis (CDN)
- **Technique:** Text clip-path masking with ScrollTrigger pin; text is revealed as clipped layer scrolls
- **Phantom Code value:** High — cinematic text reveal, hero/section text entry

### Component 03 — text-demo (REFERENCE ONLY)
- **Stack:** Vite + TypeScript + Three.js + troika-three-text + Lenis + motion + GLSL postprocessing
- **Technique:** WebGL 3D text rendering with scroll-driven GLSL postprocessing (blur, color shift)
- **Why reference only:** Requires troika-three-text renderer + custom postprocessing pipeline — easier to learn the technique and rebuild in Phantom Code's Three.js setup

### Component 04 — FullscreenClipEffect (4 variations)
- **Stack:** GSAP (CDN)
- **Technique:** Full-screen clip-path wipe animations — index.js, index2.js, index3.js, index4.js offer distinct clip-path approaches
- **Phantom Code value:** Very high — fullscreen wipes are used in hero entry, section transitions

### Component 05 — Scroll3DGrid
- **Stack:** GSAP ScrollTrigger + Lenis (CDN)
- **Technique:** CSS 3D perspective grid that rotates/scales on scroll with pinning

### Component 06 — Staggered3DGridAnimations
- **Stack:** GSAP ScrollTrigger + Lenis + SplitText (CDN)
- **Note:** SplitText requires GSAP Club license — verify before client use

### Component 07 — crt-like-effect (REFERENCE ONLY)
- **Stack:** VFX.js (CDN) + GLSL shader
- **Why reference only:** VFX.js CDN dependency; CRT effect is niche and not aligned with primary Phantom Code aesthetics

### Component 08 — text-clip-mask-on-scroll (Next.js)
- **Stack:** Next.js App Router + React + CSS Modules
- **Technique:** Scroll-driven text clip mask using CSS and React hooks
- **Note:** Only React-compatible component in the set

### Component 09 — Scroll-Transition (4 variations)
- **Stack:** GSAP ScrollTrigger + Lenis (CDN)
- **Technique:** 4 distinct scroll transition approaches including clip-path, pinning, reveal

### Component 10 — telescope-zoom
- **Stack:** GSAP ScrollTrigger + Vite
- **Technique:** Scale-up / telescope zoom on scroll — element grows from distant to fullscreen

### Component 11 — gsap-threejs (REFERENCE ONLY)
- **Stack:** Astro + GSAP ScrollTrigger + Three.js + Barba.js + TypeScript + GLSL
- **Why reference only:** This is a full site system, not a component. Extracting the GSAP/Three.js scroll binding technique requires architecture study, not direct adaptation.

### Component 12 — webgl-progressive-blur
- **Stack:** OGL (WebGL library) + Lenis + SASS + Vite + GLSL
- **Technique:** Per-frame Gaussian blur applied via OGL shader, driven by scroll velocity — blur increases with fast scroll, clears when stopped
- **Note:** OGL is a lightweight WebGL library (~11KB), cleanly structured

### Component 13 — pixel-scan-effect (REFERENCE ONLY)
- **Stack:** VFX.js (CDN)
- **Same reason as 07:** VFX.js CDN only, niche

### Component 14 — vfx-js-scroll-animation (REFERENCE ONLY)
- **Stack:** VFX.js (CDN)
- **Same as 13**

### Component 15 — containeranimation-splittext
- **Stack:** GSAP ScrollTrigger + SplitText + GSAP Container Animation
- **Technique:** Scrolling container drives character-by-character SplitText reveal
- **Note:** SplitText = GSAP Club license required

### Component 16 — sticky-grid-scroll
- **Stack:** GSAP ScrollTrigger + Lenis + Vite
- **Technique:** Grid layout with sticky positioning driven by ScrollTrigger scrubbing

### Component 17 — ImageExpansionTypography
- **Stack:** GSAP ScrollTrigger + Lenis + GSAP Flip (CDN)
- **Technique:** GSAP Flip animates image from thumbnail to fullscreen; typography enters during expansion

### Component 18 — 3DStackMotion
- **Stack:** GSAP ScrollTrigger + Lenis (CDN)
- **Technique:** Stack of cards/panels with 3D perspective transforms on scroll

### Component 19 — ConnectedGrid (4 variations)
- **Stack:** GSAP ScrollTrigger + Lenis (CDN)
- **Technique:** 4 grid animation variants with connected/linked element behavior

### Component 20 — LoopScrolling
- **Stack:** GSAP + Three.js + Lenis
- **Technique:** Infinite scroll loop — Three.js renders repeating elements in a 3D loop as user scrolls

### Component 21 — ScrollBasedLayoutAnimations
- **Stack:** GSAP ScrollTrigger + Lenis + Flip (CDN)
- **Technique:** GSAP Flip captures and animates between scroll-triggered layout states

### Component 22 — ImagePixelLoading
- **Stack:** GSAP ScrollTrigger + Lenis + Canvas API (CDN)
- **Technique:** Canvas draws a pixel grid over images, blocks clear in sequence on scroll

### Component 23 — TextRepetitionEffect
- **Stack:** GSAP + Three.js
- **Technique:** Text is repeated/echoed in Three.js scene — trailing ghost text effect

### Component 24 — animated-continuous-sections-gsap-observer
- **Stack:** GSAP Observer + SplitText (GSAP Club)
- **Technique:** GSAP Observer detects scroll direction and triggers continuous full-section transitions with split text

### Component 25 — BackgroundShift
- **Stack:** GSAP + Three.js + Locomotive Scroll
- **Technique:** Background color or Three.js scene shifts as user scrolls between sections
- **Note:** Replace Locomotive Scroll with Lenis during adaptation

### Component 26 — FoldingDOM (5 variations)
- **Stack:** Vanilla JS + CSS (imagesloaded)
- **Technique:** DOM elements fold/unfold on scroll — origami-inspired CSS transform animations (5 modes)

### Component 27 — AnimateSVGTextPath
- **Stack:** Vanilla JS + SVG (imagesloaded)
- **Technique:** Text follows animated SVG path on scroll — mathematical path offset calculation

### Component 28 — FullscreenScroll
- **Stack:** GSAP + Vanilla JS + cursor.js
- **Technique:** Fullscreen sections with scroll-driven transitions and integrated custom cursor

### Component 29 — gsap-pinned-image-mask-reveal (USE)
- **Stack:** GSAP ScrollTrigger + Lenis (minimal CDN)
- **Technique:** Image is pinned; clip-path mask animates from 0% to 100% on scroll — clean, precise
- **Why USE:** Minimal codebase, clean structure, directly applicable with only visual restyling

### Component 30 — OneElementScroll
- **Stack:** GSAP ScrollTrigger + Lenis + Flip (CDN)
- **Technique:** Single hero element scroll system with dramatic GSAP-driven state change

### Component 31 — tutorial-text-animation (dual-wave)
- **Stack:** GSAP ScrollTrigger + Lenis + Vite
- **Technique:** Dual sine-wave text animation where characters move in wave patterns on scroll

### Component 32 — Marquee color interpolation
- **Stack:** GSAP ScrollTrigger + Flip
- **Technique:** Marquee images scroll with CSS variable color interpolation — background/foreground shift

### Component 33 — SVG stroke draw
- **Stack:** GSAP ScrollTrigger
- **Technique:** SVG stroke-dashoffset animation on scroll — path draws progressively

### Component 34 — Sky/hero parallax (ANIMMASTER)
- **Stack:** GSAP ScrollTrigger + Lenis + Vite (pre-compiled dist/)
- **Technique:** Multi-layer hero with sky container parallax, hero text entrance on scroll

### Component 35 — Icon text shuffle
- **Stack:** GSAP ScrollTrigger
- **Technique:** Hero text combined with animated icon shuffle — icons/text scramble into position

### Component 36 — ingamana-scroll-animation-nextjs
- **Stack:** Next.js App Router + React + GSAP + Lenis
- **Technique:** Projects section scroll animation in Next.js

### Component 37 — ascii-image-reveal-effect
- **Stack:** Vite + Canvas API
- **Technique:** Image deconstructed into ASCII characters on Canvas; characters assemble/dissolve on scroll

### Component 38 — maximatherapy-sticky-cards
- **Stack:** GSAP ScrollTrigger + Lenis + Vite
- **Technique:** Cards stack/stick with scrubbed GSAP ScrollTrigger

### Component 39 — Feature floating positions
- **Stack:** GSAP ScrollTrigger
- **Technique:** Feature elements animate from floating positions across the viewport on scroll

### Component 40 — Card container matchMedia
- **Stack:** GSAP ScrollTrigger + matchMedia (responsive)
- **Note:** Cyrillic comments in source — international fork, verify license before production use
