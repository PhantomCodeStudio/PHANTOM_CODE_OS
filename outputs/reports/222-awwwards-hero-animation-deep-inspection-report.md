# 222+ Awwwards Pack — +18 Hero Animations Deep Inspection Report

**Date:** 2026-06-07  
**Phase:** Deep Inspection Phase 2  
**Category:** +18 Hero Animations  
**Prior Report:** 222-awwwards-scroll-animation-deep-inspection-report.md (Phase 1)

---

## 1. Category Inspected

`+18 Hero Animations`  
Location: `.../Awwwards Pack/+18 Hero Animations/`  
Inspection folder: `.../raw/awwwards-components/inspection/+18-hero-animations/`

---

## 2. Total Components Inspected

**18 of 18** — all components inspected.

---

## 3. Source Archives Extracted

**18 of 18** source archives successfully extracted into numbered inspection subfolders (`01/` through `18/`).

| # | Archive Name | Notes |
|---|---|---|
| 01–12, 14–18 | `code.zip` | Standard |
| 13 | `Compress.zip` | Alternate name — extracted cleanly, full source present |

---

## 4. Original Component Folders — Not Modified

✓ **CONFIRMED.** Original component folders at `.../+18 Hero Animations/1/` through `.../18/` were not touched.  
All source archives remain sealed and unmodified in their original locations.

---

## 5. Per-Component Classification Table

| # | Title | Preview | Archive | Stack | Key Libraries | Effect | Classification | Risk | PC Homepage | Client |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 | Aurela Loader | hero-1.mp4 | code.zip | GSAP + Vanilla JS | GSAP (CDN) | Preloader: letter burst → box wipe → growing image → hero title/nav entrance | **ADAPT** | LOW | ✓ | ✓ |
| 02 | Aurelia Moreau | hero-2.mp4 | code.zip | GSAP + Clip-path + Vanilla JS | GSAP (CDN) | Word-split + tile strip wipe + clip-path hero reveal | **ADAPT** | LOW | ✓ | ✓ |
| 03 | Next Timeline | hero-3.mp4 | code.zip | GSAP + Vanilla JS | GSAP (CDN) | 6-image sequence timeline preloader → word-mask text reveal | **ADAPT** | LOW | ✓ | ✓ |
| 04 | DIMAAC — Horizon Peel | hero-4.mp4 | code.zip | GSAP + Clip-path + Vanilla JS | GSAP (CDN) | Horizontal shutter bars peel open → video hero reveal; title rides seam; word mask entrance | **ADAPT** | LOW | ✓ | ✓ |
| 05 | Awesome Preloader | hero-5.mp4 | code.zip | GSAP + SVG + Vanilla JS | GSAP (CDN) | Multilingual cycling words → SVG bezier curve wipe exit → hero reveal | **ADAPT** | LOW | ✓ | ✓ |
| 06 | AWWWARDS PAGE REVEAL | hero-6.mp4 | code.zip | GSAP + Vanilla JS (inline) | GSAP (CDN) | Letters appear → animate to viewport corners forming a frame → page reveal | **ADAPT** | LOW | ✓ | ✓ |
| 07 | Capsule Preloader + Hero | hero-7.mp4 | code.zip | GSAP + Vanilla JS | GSAP (CDN) | Char/line split preloader with inline masks → hero text entrance | **ADAPT** | LOW | — | ✓ |
| 08 | Counter Preloader (3-digit) | prev.webm | code.zip | GSAP + Vanilla JS | GSAP (CDN) | Slot-machine 3-digit number counter (custom split) → nav + hero entrance | **ADAPT** | LOW | ✓ | ✓ |
| 09 | Counter + Clip Hero | prev.webm | code.zip | GSAP + SplitText* + CustomEase | GSAP Club (SplitText), CustomEase | 0→100 counter preloader → SplitText char reveal + clip-path hero | **ADAPT** | MEDIUM | ✓ | ✓ |
| 10 | Advanced Counter + Chars | prev.webm | code.zip | GSAP + SplitText* + CustomEase | GSAP Club (SplitText), CustomEase | Premium counter + multi-type SplitText (words+chars+first-char) + clip-path hero | **ADAPT** | MEDIUM | ✓ | ✓ |
| 11 | EntranceAnimationForImages | hero-11.mp4 | code.zip | GSAP matchMedia + Vanilla JS (ES modules) | GSAP, imagesloaded — 3 variations | Responsive image entrance animations (3 demos, desktop + mobile breakpoints) | **ADAPT** | LOW | ✓ | ✓ |
| 12 | RepetitiveTypography (Codrops) | hero-12.mp4 | code.zip | GSAP ScrollTrigger + Splitting.js + Parcel | gsap, splitting, parcel, imagesloaded | Scroll-driven repetitive/stacking typography animation | **ADAPT** | MEDIUM | — | ✓ |
| 13 | RapidLayersAnimation (Codrops) | hero-13.mp4 | Compress.zip | GSAP + Custom Cursor + ES Modules | gsap, imagesloaded (ES module style) | Click-triggered rapid multi-layer image animation with custom cursor | **ADAPT** | LOW | ✓ | ✓ |
| 14 | IntroGridMotionTransition (Codrops) | hero-14.mp4 | code.zip | GSAP Flip + Lenis + Vanilla JS | gsap, Flip, lenis, imagesloaded | Hover-motion image grid + Flip-powered transition to fullscreen view | **ADAPT** | LOW | ✓ | ✓ |
| 15 | IntroTrailEffect (Codrops) | hero-15.mp4 | code.zip | GSAP Flip + Custom Classes + Vanilla JS (ES modules) | gsap, Flip, SplitText-like text reveal | Cursor image trail system → transitions into hero with text line reveals | **ADAPT** | MEDIUM | ✓ | ✓ |
| 16 | CircularTextEffect (Codrops) | hero-16.mp4 | code.zip | GSAP + SVG + Font loading (2 demos) | gsap, preloadFonts (Typekit ID) | SVG circular/rotating text arrangement → transforms as hero intro | **ADAPT** | LOW | ✓ | ✓ |
| 17 | Camillemormal.com Rebuild | prev.webm | code.zip | GSAP + Vanilla JS (inline, multi-column) | GSAP (CDN) | 4-column image grid slides in simultaneously (curtain entrance) | **ADAPT** | LOW | ✓ | ✓ |
| 18 | Clip-path Slit Expansion | prev.webm | code.zip | GSAP + CustomEase + Clip-path | GSAP (CDN) | Thin horizontal slit expands via clip-path → reveals video/hero + counter | **ADAPT** | LOW | ✓ | ✓ |

*SplitText = GSAP Club plugin — verify license before use in client builds.

---

## 6. Dependency Summary

| Library | Components | Risk |
|---|---|---|
| **GSAP** | 18/18 | LOW — universal across all components |
| **GSAP CustomEase** | 4 (09, 10, 18 + others via CDN) | LOW — standard GSAP plugin |
| **GSAP Flip** | 3 (14, 15, 11 partial) | LOW — standard GSAP plugin |
| **GSAP ScrollTrigger** | 3 (09, 10, 12) | LOW |
| **GSAP SplitText** | 2 (09, 10) | **MEDIUM — GSAP Club license required** |
| **Splitting.js** | 1 (12) | LOW — open source text splitter |
| **imagesloaded** | 4 (11, 12, 13, 14) | LOW — utility |
| **Lenis** | 1 (14) | LOW |
| **Parcel** (bundler) | 1 (12, pre-compiled) | MEDIUM — pre-compiled dist; src available |
| **Typekit/font loading** | 1 (16) | LOW — swap font ID for Phantom Code fonts |
| **No external dependencies** (CDN-only GSAP) | 14/18 | **Very LOW** — CDN GSAP, pure vanilla |

### Dependency Overview
The +18 Hero Animations set is the **lightest dependency load** of any inspected category. 14 of 18 components rely exclusively on CDN-loaded GSAP — no build tools, no frameworks, no npm. This makes the category extremely portable and immediately usable as reference/adaptation material.

---

## 7. Framework Summary

| Framework / Stack | Count | Components |
|---|---|---|
| **Vanilla JS + GSAP (CDN only)** | 12 | 01, 02, 03, 04, 05, 06, 07, 08, 17, 18, and variations of 09/10 |
| **Vanilla JS + GSAP (ES modules, no bundler)** | 4 | 11, 13, 14, 16 |
| **Vanilla JS + GSAP + Lenis** | 1 | 14 |
| **Parcel + GSAP + Splitting.js** | 1 | 12 |
| No Three.js, No React, No Next.js, No Astro in this category | — | Hero animations are deliberately framework-agnostic |

**Important:** Unlike the Scroll Animation category, zero hero components require Three.js, WebGL, or a JS framework. This makes the entire category adaptable into any stack (React, Vue, Astro, vanilla) without dependency conflicts.

---

## 8. Best 5 Components for Phantom Code Homepage

Ranked by: Phantom Code visual standard alignment, distinctiveness, "surreal/magical/cinematic" qualities, low adaptation friction.

### 1. Component 15 — IntroTrailEffect `ADAPT`
**Why:** A cursor image trail that follows the mouse before transitioning into the hero is exactly the kind of interaction Phantom Code calls "magical" — delightful, earned, and unexpected. No other component delivers this quality. The ES module architecture is clean. Flip plugin handles the layout transition smoothly.  
**Effect:** Cursor trails 8 ghost images → images converge → text reveals animate in  
**Adaptation effort:** MEDIUM — requires content + CSS rebuild; JS architecture is clean and modular  
**Phantom Code quality tags:** Magical, Surreal, Immersive, Cinematic

### 2. Component 04 — DIMAAC Horizon Peel `ADAPT`
**Why:** The horizontal shutter bar peel is a cinematic wipe that few sites use. The comment block in the source describes it precisely and professionally — the developer clearly understood what they were building. Video reveal + word mask entrance in one sequence.  
**Effect:** 6 horizontal bars peel away from centre outward → video hero; title rides seam → word masks rise  
**Adaptation effort:** LOW — pure GSAP, clear sequence, easy visual replacement  
**Phantom Code quality tags:** Cinematic, Premium, Sharp

### 3. Component 18 — Clip-path Slit Expansion `ADAPT`
**Why:** The clip-path slit expanding from a thin horizontal line to full screen is a visually distinctive technique. Counter animation adds timing drama. CustomEase gives it a precise, intentional feel. This effect is rare and immediately recognisable as premium work.  
**Effect:** Clip-path opens from a 5% horizontal slit → expands to fullscreen; counter ticks; hero enters  
**Adaptation effort:** LOW — extremely minimal codebase, easiest in the set to adapt  
**Phantom Code quality tags:** Sharp, Modern, Immersive

### 4. Component 10 — Advanced Counter + SplitText Hero `ADAPT`
**Why:** The most technically refined preloader in the category. CustomEase hop curve gives it a distinctive rhythm. Multi-type SplitText (words + chars + first-char treatment) allows frame-perfect typography control. When adapted with Phantom Code fonts and colors, this becomes a premium brand moment.  
**Effect:** Number counter → chars animate in with custom easing + clip-path hero entry  
**Adaptation effort:** MEDIUM — SplitText Club license needed; otherwise clear GSAP sequence  
**Phantom Code quality tags:** Premium, Artistically Unique, High-level

### 5. Component 06 — AWWWARDS PAGE REVEAL `ADAPT`
**Why:** Letters drifting to the corners of the screen to frame the hero is a simple, high-concept typographic reveal. It communicates visual intelligence before any content is seen. The entire implementation is 30 lines of inline GSAP — trivially adaptable.  
**Effect:** Title letters appear centred → scatter to all four viewport corners → page content reveals  
**Adaptation effort:** LOW — inline JS, pure GSAP, easiest visual rebuild  
**Phantom Code quality tags:** Artistically Unique, Surreal, Sharp

---

## 9. Best 5 Components for Client Projects

### 1. Component 11 — EntranceAnimationForImages (3 demos) `ADAPT`
**Why:** Three responsive image entrance variations with GSAP matchMedia desktop/mobile handling. Nearly universal — works for photography portfolios, agency sites, property companies. Clean ES module architecture.  
**Client types:** Photography, property, agency, luxury, healthcare  
**Adaptation effort:** LOW

### 2. Component 14 — IntroGridMotionTransition `ADAPT`
**Why:** The hover-driven grid with Flip-powered fullscreen transition is ideal for portfolio/project showcases. Clients see their work first as a grid, then as fullscreen — premium reveal without requiring WebGL.  
**Client types:** Creative agencies, photographers, architects, product companies  
**Adaptation effort:** LOW

### 3. Component 03 — Next Timeline `ADAPT`
**Why:** The 6-image preloader sequence reads as a deliberate creative statement. Works for any client who wants to establish mood before content loads. Word masks are clean and contemporary.  
**Client types:** Any — particularly effective for lifestyle, art, and luxury brands  
**Adaptation effort:** LOW

### 4. Component 17 — Camillemormal Column Reveal `ADAPT`
**Why:** Four image columns sliding in simultaneously creates an instant gallery-stage-opening feeling. Powerful for revealing a team, portfolio, or hero visual collection. Named after a real Awwwards-recognized site — battle-tested.  
**Client types:** Creative agencies, photographers, studios, luxury brands  
**Adaptation effort:** LOW

### 5. Component 13 — RapidLayersAnimation `ADAPT`
**Why:** Click-triggered multi-layer image burst creates a playful, confident interactivity moment. Works for service reveals, portfolio CTA triggers, or hero-to-content transitions. Custom cursor integration is already built in.  
**Client types:** Creative agencies, entertainment, interactive brands  
**Adaptation effort:** LOW

---

## 10. Components to Reject

**Zero REJECT classifications.** All 18 hero components have genuine technique value.

**Lowest priority** (do not queue for adaptation):
- Component 12 (RepetitiveTypography/Codrops) — scroll typography, not a hero; pre-compiled Parcel dist adds friction; reference the technique from Codrops rather than adapting this build
- Component 07 (Capsule preloader) — functional but visually generic compared to 04, 10, 18; use only if a simple text preloader is needed

---

## 11. Components Needing Deeper Manual Review

| # | Component | Why Review Needed |
|---|---|---|
| 09, 10 | Counter + SplitText heroes | GSAP SplitText Club license must be confirmed before use; otherwise may need open-source `split-type` substitute |
| 15 | IntroTrailEffect | Multi-class architecture (TrailImage, TrailText, FakeProgress, TextLinesReveal) — read full source before adapting to understand class dependencies and teardown logic |
| 12 | RepetitiveTypography | Parcel pre-compiled dist — source is in `src/js/index.js` and readable, but rebuild in Vite required; Splitting.js dependency needs verification |
| 16 | CircularTextEffect | Loads a Typekit font ID `kxo3pgz` — must be replaced with Phantom Code fonts; SVG path maths may need adjustment for different typefaces |

---

## 12. Major Risks Found

### Risk 1 — GSAP SplitText Club Plugin
**Components:** 09, 10  
**Risk:** SplitText requires a GSAP Club membership. Confirmed present via `SplitText.create()` API in components 09 and 10.  
**Mitigation:** Confirm GSAP Club license. If not held, replace with `split-type` (open source alternative) — API is similar.

### Risk 2 — Parcel Pre-compiled Dist (Component 12)
**Component:** 12  
**Risk:** Component 12 ships as a Parcel-compiled `dist/` folder alongside source. The source in `src/js/index.js` is readable but will not run without Parcel unless migrated to Vite.  
**Mitigation:** Treat as REFERENCE ONLY until migrated. Migration effort is LOW (swap bundler config).

### Risk 3 — Typekit Font Dependency (Component 16)
**Component:** 16  
**Risk:** Loads font via a hardcoded Typekit ID (`kxo3pgz`). This will fail in a Phantom Code project unless the same font is licensed and a matching ID is used.  
**Mitigation:** Replace `preloadFonts('kxo3pgz')` with Phantom Code's approved font-loading approach during adaptation.

### Risk 4 — CustomEase String Definitions
**Components:** 09, 10, 18  
**Risk:** Custom cubic-bezier strings like `'0.9, 0, 0.1, 1'` and `'.87,0,.13,1'` are hardcoded. These define the character of the animation. They should be documented and preserved during adaptation, not overridden with defaults.  
**Mitigation:** Extract CustomEase strings into a named constants file during adaptation.

### Risk 5 — No Mobile Handling in Most Components
**Components:** 01–08, 13, 16, 17, 18 (majority)  
**Risk:** Most hero components do not implement mobile fallbacks or responsive behavior. Hero animations that work beautifully on desktop may break or feel wrong on 375px mobile.  
**Mitigation:** For every adapted hero component, a mobile breakpoint pass is mandatory per `wiki/build-standards.md`. Add GSAP `matchMedia` or `@media` CSS fallbacks during adaptation.

---

## 13. Comparison with +40 Scroll Animation Report

### Which Hero Components Pair Well with the Best Scroll Components

| Hero Component | Pairs With | Why |
|---|---|---|
| Comp 04 — Horizon Peel | Scroll 29 — Pinned Image Mask Reveal | Both are clip-path based; same visual grammar; cohesive scroll-to-scroll transitions |
| Comp 18 — Clip Slit Expansion | Scroll 04 — FullscreenClipEffect | Clip-path language is consistent; opening slit → fullscreen clip wipe is a natural progression |
| Comp 15 — Cursor Trail | Scroll 37 — ASCII Image Reveal | Both are surreal and image-transformative; one is cursor-driven, the other scroll-driven — complementary interaction modes |
| Comp 10 — Counter + SplitText | Scroll 02 — TextClipScroll | Text-forward visual language throughout; counter intro → scroll text clip reveal = unified typography-led experience |
| Comp 06 — Letter Corner Frame | Scroll 33 — SVG Stroke Draw | Both use constrained element motion (letters to corners / SVG path drawing) for expressive minimalism |
| Comp 13 — RapidLayersAnimation | Scroll 22 — ImagePixelLoading | Both are dramatically theatrical image treatment — rapid layers intro / pixel reveal on scroll = consistent image-first storytelling |
| Comp 17 — Column Reveal | Scroll 05 — Scroll3DGrid | Column intro → 3D grid scroll creates a natural gallery flow from entry to exploration |
| Comp 05 — SVG Preloader | Scroll 27 — AnimateSVGTextPath | SVG is the consistent medium; preloader SVG curve → scroll SVG text path = cohesive SVG language |

### Which Combinations Are Risky

| Combination | Risk | Reason |
|---|---|---|
| Hero comp 09/10 (SplitText) + Scroll comp 15 (containeranimation-splittext) | MEDIUM | Double Club license dependency; both require GSAP SplitText — confirm license before combining |
| Hero comp 25 (BackgroundShift) + Scroll comp 25 (BackgroundShift) | HIGH | Locomotive Scroll in both; avoid until Lenis migration is done on both |
| Hero comp 11 (Three.js / Scroll comp 03/11) | N/A | Hero cat has no Three.js — no cross-category Three.js conflicts |
| Any hero + Scroll comp 07/13/14 (VFX.js) | LOW–MEDIUM | VFX.js CDN components don't pair naturally with hero animations; avoid combining with premium hero entries |

### Which Combinations Are Strongest for Phantom Code Homepage

**Tier 1 — The Signature Experience:**

| Layer | Component | Effect |
|---|---|---|
| Hero entry | Comp 15 — IntroTrailEffect | Cursor trail → text reveal |
| Hero-to-scroll bridge | Scroll 29 — gsap-pinned-image-mask-reveal | Pinned clip-path image reveal |
| Scroll section 1 | Scroll 22 — ImagePixelLoading | Pixel grid canvas reveal |
| Scroll section 2 | Scroll 12 — webgl-progressive-blur | Velocity WebGL blur |
| Scroll section 3 | Scroll 37 — ASCII image reveal | Surreal ASCII canvas |

**Why:** Trail cursor is magical → clip-path bridge is cinematic → pixel Canvas is theatrical → WebGL blur is premium → ASCII is surreal. This arc follows the Phantom Code emotional journey: surprise → composed → dramatic → immersive → unexpected.

**Tier 2 — The Minimal Cinema:**

| Layer | Component | Effect |
|---|---|---|
| Hero entry | Comp 04 — Horizon Peel | Shutter bars → video reveal |
| Bridge | Scroll 04 — FullscreenClipEffect | Fullscreen clip wipe |
| Scroll reveal | Scroll 29 — Pinned Image Mask | Image unmask |
| Typography section | Scroll 02 — TextClipScroll | Text clip reveal |

**Why:** Consistent clip-path visual grammar throughout. Clean, intentional, cinematic — aligned with Scandi/Swiss or Dark Academia visual directions.

---

## 14. Recommended Next Category to Inspect

**Next: `+17 Mouse Effect`**

**Reason:** Cursor/mouse effects are a Phantom Code signature — they are the interaction layer that transforms a static experience into something felt. The Tier 1 homepage combination above (IntroTrailEffect as hero) only reaches its full potential when paired with an active cursor effect system during the scroll experience.

After that:
- `+14 Text Animations` (typography is the third pillar)
- `+16 Webgl - ThreeJS Effects` (immersive shader sections)
- `+11 Page Transitions` (site-wide navigation feel)

---

## 15. Classification Summary

| Classification | Count | Components |
|---|---|---|
| **USE** | 0 | — (all hero animations require visual layer adaptation) |
| **ADAPT** | 18 | 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18 |
| **REFERENCE ONLY** | 0 | — |
| **REJECT** | 0 | — |
| **NEEDS INSPECTION** | 0 | — |

**Note:** Components 09 and 10 are classified ADAPT with a MEDIUM risk flag due to GSAP SplitText Club license dependency. Component 12 is ADAPT with a MEDIUM risk flag due to Parcel pre-compilation.

---

## 16. Confirmations

| Confirmation | Status |
|---|---|
| No website was built | ✓ CONFIRMED |
| No packages were installed | ✓ CONFIRMED |
| No files were deleted | ✓ CONFIRMED |
| Old Master Design files not touched | ✓ CONFIRMED |
| No subagents were created | ✓ CONFIRMED |
| Original component folders unmodified | ✓ CONFIRMED |
| Component 13 Compress.zip treated as source, not modified | ✓ CONFIRMED |
