# 222+ Awwwards Pack — Deep Inspection Report
## Phase 4: +16 Webgl - ThreeJS Effects

**Date:** 2026-06-07
**Category:** +16 Webgl - ThreeJS Effects
**Components inspected:** 16 of 16
**Inspector:** Claude Code (Phantom Code OS)
**Extraction path:** `C:\Users\User\Documents\PHANTOM_CODE_OS\raw\awwwards-components\inspection\+16-webgl-threejs-effects\`

---

## Section 1: Files Read Before Inspection

| File | Status |
|---|---|
| `PHANTOM_CODE_OS/CLAUDE.md` | READ |
| `wiki/component-system.md` | READ |
| `wiki/visual-direction.md` | READ |
| `wiki/build-standards.md` | READ |
| `skills/frontend/build-from-components.md` | READ |
| `skills/motion/create-shader-reveal.md` | NOT FOUND (file does not exist in skills/motion/) |
| Prior report: 222-awwwards-scroll-animation-deep-inspection-report.md | READ |
| Prior report: 222-awwwards-hero-animation-deep-inspection-report.md | READ |
| Prior report: 222-awwwards-mouse-effect-deep-inspection-report.md | READ |
| Prior report: 222-awwwards-category-reconciliation-report.md | READ |

---

## Section 2: Extraction Confirmation

All 16 code.zip files extracted successfully.

| Component | Extraction Path | Root Subfolder | Status |
|---|---|---|---|
| 01 | `inspection/+16-webgl-threejs-effects/01/` | WebGPU-clair-obscur-gommage-codrops-master | OK |
| 02 | `inspection/+16-webgl-threejs-effects/02/` | webgl-mouseover-effects-master | OK |
| 03 | `inspection/+16-webgl-threejs-effects/03/` | gooey-hover-codrops-master | OK |
| 04 | `inspection/+16-webgl-threejs-effects/04/` | StickyImageEffect-master | OK |
| 05 | `inspection/+16-webgl-threejs-effects/05/` | tutorial-grid-main | OK |
| 06 | `inspection/+16-webgl-threejs-effects/06/` | r3f-image-reveal-effect-main | OK |
| 07 | `inspection/+16-webgl-threejs-effects/07/` | vfx-js-text-shadow-effect | OK |
| 08 | `inspection/+16-webgl-threejs-effects/08/` | DistortedPixels-master | OK |
| 09 | `inspection/+16-webgl-threejs-effects/09/` | interactive-particles-master | OK |
| 10 | `inspection/+16-webgl-threejs-effects/10/` | sdf-lensblur-master | OK |
| 11 | `inspection/+16-webgl-threejs-effects/11/` | WebGLBlobs-main | OK |
| 12 | `inspection/+16-webgl-threejs-effects/12/` | the-substance-master | OK |
| 13 | `inspection/+16-webgl-threejs-effects/13/` | morphing-2d-demo-main | OK |
| 14 | `inspection/+16-webgl-threejs-effects/14/` | files | OK |
| 15 | `inspection/+16-webgl-threejs-effects/15/` | dist (pre-compiled) | OK |
| 16 | `inspection/+16-webgl-threejs-effects/16/` | dist (pre-compiled + GLSL buffers) | OK |

**Note on comps 15 and 16:** Both delivered as pre-compiled Vite `dist/` bundles with no source directory. Actual app code was read from `dist/js/dev/app.js` (unminified dev bundle included). GLSL shaders accessible in comp 16 as separate files in `dist/files/`.

---

## Section 3: Component Inspection Cards

---

### Component 01 — WebGPU Clair-Obscur Gommage (Codrops)

| Field | Value |
|---|---|
| **Root folder** | WebGPU-clair-obscur-gommage-codrops-master |
| **Effect type** | Hero page reveal — dark-to-light gommage ("scraping") with MSDF text + petal particles + bloom |
| **Framework** | Three.js WebGPU (`three/webgpu` + TSL node shaders) |
| **Three.js version** | 0.174.0 |
| **Renderer** | WebGPURenderer (NOT WebGLRenderer) |
| **Shader system** | TSL (Three.js Shading Language) — node-based, imports: `float, mrt, pass, output` from `three/tsl`; bloom from `three/examples/jsm/tsl/display/BloomNode.js` |
| **GLSL files** | None (TSL replaces raw GLSL in this component) |
| **Dependencies** | three@0.174.0, gsap@3.14.2, three-msdf-text-utils, vite |
| **Build tool** | Vite |
| **External CDN** | No |
| **WebGPU required** | YES — will NOT run in Safari, ~70% browser support globally |
| **Safari compatible** | NO |
| **Mobile feasibility** | Needs fallback — WebGPU not available in WebKit/Safari |
| **Mouse/interaction** | Cursor drives gommage reveal progress + petal particle system |
| **Adaptation complexity** | HIGH — WebGPU + TSL is a new paradigm; shaders cannot be ported to legacy GLSL without significant rewrite |
| **Phantom Code use case** | Hero reveal sequence (premium), loading screen with text emergence, campaign landing pages |
| **Risks** | WebGPU browser support ~70%; TSL syntax unfamiliar; MSDF font pipeline requires font atlas generation; bloom node may conflict with custom post-processing |
| **Classification** | **ADAPT** |
| **Notes** | Most technically advanced component in the category. Clair-obscur (French: "light-dark") creates cinematic reveal. Phantom Code quality: Cinematic, Magical, Immersive. Prioritize WebGL fallback path before using in production. |

---

### Component 02 — WebGL Mouseover Effects (Codrops / 3 Distortion Modes)

| Field | Value |
|---|---|
| **Root folder** | webgl-mouseover-effects-master |
| **Effect type** | Post-processing mouse distortion on gallery images — 3 switchable modes |
| **Mode 0** | Chromatic aberration circle — RGB channels offset by mouse velocity (color-fringe lens effect) |
| **Mode 1** | Zoom warp — viewport zooms/warps toward mouse position |
| **Mode 2** | Hash noise warp — hash-based random noise displacement around cursor |
| **Framework** | Three.js + EffectComposer |
| **Three.js version** | 0.122.0 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Custom fragment shader with `uType` switch, `uVelo` velocity uniform |
| **Dependencies** | three@0.122.0, @johh/three-effectcomposer, glsl-noise, parcel-bundler@1.x |
| **Build tool** | Parcel 1.x (legacy) |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Mouse-only — needs touch event adaptation for mobile |
| **Adaptation complexity** | MEDIUM — chromatic aberration is the standout mode, extract shader, modernize build |
| **Phantom Code use case** | Gallery hover effects, portfolio section image interaction, image reveal post-FX |
| **Risks** | Parcel 1.x is EOL; `@johh/three-effectcomposer` is an old fork — use Three.js built-in EffectComposer instead; Three.js r122 needs upgrade to r165+ |
| **Classification** | **ADAPT** |
| **Notes** | The chromatic aberration mode (uType==0) is the premium choice for Phantom Code. Extract that shader and adapt with updated Three.js + modern build. |

---

### Component 03 — Gooey Hover / WebGL Gallery Transitions (Codrops)

| Field | Value |
|---|---|
| **Root folder** | gooey-hover-codrops-master |
| **Effect type** | WebGL gallery with 5 switchable image transition effects |
| **Shader effects** | trippyShader (psychedelic wave), shapeShader (geometric), gooeyShader (liquid merge), waveShader (ripple), revealShader (curtain reveal) |
| **Framework** | Three.js + glslify + Webpack 4 |
| **Three.js version** | 0.112.1 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | 5 shader files via glslify module system |
| **Dependencies** | three@0.112.1, gsap@2.1.3, glslify, imagesloaded, webfontloader, webpack@4 |
| **Build tool** | Webpack 4 (legacy) |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Partial — gallery works, transition triggers may need touch adaptation |
| **Adaptation complexity** | HIGH — Three.js r112 (very old), GSAP v2 (EOL), Webpack 4, glslify (non-standard) — full modernization required |
| **Phantom Code use case** | Case study gallery transitions, portfolio navigation, creative section reveals |
| **Risks** | Three.js r112 incompatible with current ecosystem; GSAP v2 API differs significantly from v3; glslify adds build complexity; full rewrite of shader loading needed |
| **Classification** | **ADAPT** |
| **Notes** | The gooey liquid merge shader is the highest-value asset here. Extract the GLSL, modernize with Three.js r165+, GSAP v3, Vite. The 5-shader system concept (switchable effects per section) is also worth adapting. |

---

### Component 04 — StickyImageEffect — Magnetic WebGL Slider (Codrops / Ultranoir)

| Field | Value |
|---|---|
| **Root folder** | StickyImageEffect-master |
| **Effect type** | Sticky/magnetic WebGL image slider with cursor-grab interaction |
| **Architecture** | 4 classes: Showcase, Slides, Cursor, Grab |
| **Framework** | Three.js + Parcel 1.x |
| **Three.js version** | 0.117.1 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Inline vertex/fragment shaders in Slides class |
| **Dependencies** | three@0.117.1, imagesloaded, parcel-bundler@1.x |
| **Build tool** | Parcel 1.x (legacy) |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Touch/grab interaction needs adaptation — `Grab` class is mouse-only |
| **Adaptation complexity** | MEDIUM — core Showcase/Slides architecture is clean; upgrade Three.js, port shaders, replace Parcel with Vite |
| **Phantom Code use case** | Ultranoir-style agency hero sliders, work/case study showcase, sticky navigation image |
| **Risks** | Parcel 1.x EOL; Three.js r117 (old); cursor grab class needs rethinking for mobile/touch |
| **Classification** | **ADAPT** |
| **Notes** | Classic Codrops Ultranoir slider implementation. Sticky image distortion on grab is a Phantom Code-level interaction. Clean architecture — good candidate for modernization. |

---

### Component 05 — WebGL Image Grid (Tutorial Grid)

| Field | Value |
|---|---|
| **Root folder** | tutorial-grid-main |
| **Effect type** | WebGL image grid with scroll/hover card materials and AssetsManager preloading |
| **Architecture** | Grid → Card → CardMaterial; AssetsManager loads 10 `.webp` textures |
| **Framework** | Three.js + Vite |
| **Three.js version** | 0.168.0 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Inline CardMaterial vertex/fragment shaders |
| **Dependencies** | three@0.168.0, vite@5.3.1 |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Grid is responsive — good mobile candidate |
| **Adaptation complexity** | LOW — modern Three.js, Vite, clean architecture; asset swap is straightforward |
| **Phantom Code use case** | Portfolio grids, case study image grids, work archive sections, image-heavy showcases |
| **Risks** | Minimal — only risk is CardMaterial shader adaptation for Phantom Code visual style |
| **Classification** | **ADAPT** |
| **Notes** | Best structured grid component in the category. Modern stack (r168, Vite 5). Clean separation of concerns. AssetsManager preloading pattern is production-ready. |

---

### Component 06 — R3F Image Reveal Effect

| Field | Value |
|---|---|
| **Root folder** | r3f-image-reveal-effect-main |
| **Effect type** | React Three Fiber image reveal with dark/light mode toggle, fullscreen toggle, reveal progress animation |
| **Framework** | React 18 + react-three-fiber v8 + framer-motion |
| **Three.js version** | Via @react-three/fiber@8 (bundled Three.js r163+) |
| **Renderer** | Via R3F Canvas |
| **GLSL files** | Via R3F ShaderMaterial (RevealImage component) |
| **Dependencies** | react@18, @react-three/fiber@8, @react-three/drei, framer-motion, leva, vite |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | React handles responsive; reveal animation adapts well |
| **Adaptation complexity** | MEDIUM — R3F vs vanilla Three.js choice; Leva debug panel should be stripped; framer-motion adds bundle weight |
| **Phantom Code use case** | React-based hero image reveals, Next.js project image sections, portfolio case study openers |
| **Risks** | R3F adds bundle overhead; Leva (debug panel) must be removed for production; framer-motion dependency; dark/light toggle may conflict with Phantom Code style system |
| **Classification** | **ADAPT** |
| **Notes** | Only R3F component in this category with current v8 stack. RevealImage component is clean. Use if project is already React/Next.js — otherwise prefer vanilla Three.js equivalent. |

---

### Component 07 — VFX-JS Text Shadow/Light Effect

| Field | Value |
|---|---|
| **Root folder** | vfx-js-text-shadow-effect |
| **Effect type** | 64-sample ray-marching text shadow/light shader applied to HTML elements |
| **Framework** | VFX-JS (CDN-only) — NOT standalone Three.js |
| **Three.js version** | N/A (VFX-JS wraps WebGL internally) |
| **Renderer** | VFX-JS internal WebGL renderer |
| **GLSL files** | Custom fragment shaders written as strings in script.js |
| **Dependencies** | `@vfx-js/core@0.6.0` via `https://esm.sh/@vfx-js/core@0.6.0` (CDN-only import) |
| **Build tool** | None — vanilla HTML/JS |
| **External CDN** | YES — requires internet access to esm.sh at runtime |
| **Safari compatible** | Likely yes |
| **Mobile feasibility** | CDN lib may degrade; ray-marching is GPU-intensive on mobile |
| **Adaptation complexity** | HIGH — CDN-only; VFX-JS has no npm package suitable for modern bundlers; GLSL shader concepts are extractable but the library is non-portable |
| **Phantom Code use case** | Text glow/shadow effect reference — GLSL technique study only |
| **Risks** | CDN dependency at runtime is unacceptable for production; esm.sh URL could change/break; VFX-JS has poor documentation and maintenance; cannot bundle locally |
| **Classification** | **REFERENCE ONLY** |
| **Notes** | The 64-sample ray-marching approach for text shadows is technically interesting. Study the GLSL technique, but do NOT use VFX-JS in production. Extract the shader concept and reimplement in vanilla Three.js ShaderMaterial. |

---

### Component 08 — DistortedPixels (Multiple Distortion Variations)

| Field | Value |
|---|---|
| **Root folder** | DistortedPixels-master |
| **Effect type** | Mouse-velocity-driven pixel distortion shader — 4 HTML demo variations |
| **Architecture** | Sketch class with `prevX/prevY/vX/vY` velocity tracking; ShaderMaterial; multiple HTML entry points |
| **Framework** | Three.js + lil-gui (HTML static pages) |
| **Three.js version** | Unknown — no package.json found; likely CDN import |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Inline ShaderMaterial vertex/fragment shaders |
| **Dependencies** | Three.js (CDN), lil-gui |
| **Build tool** | None (static HTML) |
| **External CDN** | Possibly — depends on how Three.js is loaded |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Mouse-only velocity tracking — needs touch event adaptation |
| **Adaptation complexity** | LOW — clean Sketch class pattern; adapt velocity tracking for touch, bundle with Vite |
| **Phantom Code use case** | Image hover distortion, scroll velocity-driven effects, mouse trail distortion on images |
| **Risks** | No package.json — need to determine exact Three.js version and bundle properly; lil-gui must be removed for production |
| **Classification** | **ADAPT** |
| **Notes** | Velocity-driven pixel distortion is versatile. 4 demo variations give range of effects. Bundle properly with Vite, strip lil-gui, adapt for touch. |

---

### Component 09 — Interactive Particles (Bruno Imbrizi / TouchTexture)

| Field | Value |
|---|---|
| **Root folder** | interactive-particles-master |
| **Effect type** | Image pixels → Three.js BufferGeometry particles driven by TouchTexture mouse repulsion |
| **Architecture** | Particles.js reads image pixel data from canvas 2D ctx → creates per-pixel position BufferGeometry → discards dark pixels → TouchTexture drives repulsion uniform |
| **Framework** | Three.js + Webpack 4 + glslify |
| **Three.js version** | 0.99.0 (extremely old — 2018) |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Yes — particle vertex/fragment shaders via glslify |
| **Dependencies** | three@0.99.0, gsap@2.0.2, dat.gui, glslify, imagesloaded, webpack@4 |
| **Build tool** | Webpack 4 (legacy) |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Particle count is per-pixel — must reduce density for mobile; touch needs to replace mouse |
| **Adaptation complexity** | HIGH — Three.js r99 is 7+ major versions behind; GSAP v2 EOL; Webpack 4; full modernization requires rebuilding Particles.js with current BufferGeometry API |
| **Phantom Code use case** | Portrait/face particle reveal, brand image to particles, hero to particles transition, interactive generative art section |
| **Risks** | Three.js r99 API differs significantly from r165+; BufferGeometry constructor changed; GSAP v2 incompatible with v3; performance risk on mobile with full-resolution particle count; dat.gui must be stripped |
| **Classification** | **ADAPT** |
| **Notes** | This is the famous Bruno Imbrizi interactive particles demo — one of the most-referenced Three.js effects of all time. Phantom Code value is very high. Modernize with Three.js r165+, GSAP v3, Vite. The TouchTexture pattern is elegant and worth keeping. |

---

### Component 10 — SDF Lens Blur (Codrops)

| Field | Value |
|---|---|
| **Root folder** | sdf-lensblur-master |
| **Effect type** | SDF (Signed Distance Field) lens blur applied to full-viewport plane — mouse dampens through scene |
| **Architecture** | Single fragment shader, orthographic camera, mouse damp via THREE.Vector2 lerp, URL `?var=N` parameter for switching shader variations |
| **Framework** | Three.js + Vite |
| **Three.js version** | 0.165.0 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Yes — custom fragment shader with SDF lens blur math |
| **Dependencies** | three@0.165.0, vite@5.2.0 |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Orthographic plane shader scales well; mouse lerp maps cleanly to touch |
| **Adaptation complexity** | LOW — modern stack, clean single-file shader, straightforward adaptation |
| **Phantom Code use case** | Hero background blur effect, image transition blur, depth-of-field aesthetic for photography sections, loading overlay blur |
| **Risks** | Minimal — lens blur is computationally light; SDF math is well-understood |
| **Classification** | **USE** |
| **Notes** | Best combination of visual quality, code cleanliness, and low adaptation effort in the category. SDF lens blur is a premium, rare-looking effect that aligns with Phantom Code's cinematic and magical qualities. Modern stack. Ready to integrate with minimal changes. |

---

### Component 11 — WebGL Blobs (Codrops)

| Field | Value |
|---|---|
| **Root folder** | WebGLBlobs-main |
| **Effect type** | Animated 3D blob forms driven by GSAP timeline + clip-path article content reveal |
| **Architecture** | 3 Blob instances with configurable `(size, speed, color, freq, density, strength, offset)` params; GSAP timeline drives blob animation + article `clip-path` transitions |
| **Framework** | Three.js + Parcel 1.x + GSAP + glsl-noise + glsl-rotate |
| **Three.js version** | 0.99.0 |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Yes — glsl-noise, glsl-rotate via glslify imports |
| **Dependencies** | three@0.99.0, gsap@3.5.1, glsl-noise, glsl-rotate, parcel@1.x |
| **Build tool** | Parcel 1.x (legacy) |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | GSAP clip-path works on mobile; blob rendering is performant at small sizes |
| **Adaptation complexity** | MEDIUM — Three.js r99 needs upgrade; Parcel 1.x needs replacement with Vite; GSAP is already v3; glsl-noise/rotate need bundler-compatible imports |
| **Phantom Code use case** | Organic section dividers, background blob animation, organic hero background, digital wellness or luxury brand sections |
| **Risks** | Three.js r99 BufferGeometry API gap; Parcel 1.x EOL; glsl-noise/rotate as npm packages may need vite-plugin-glsl |
| **Classification** | **ADAPT** |
| **Notes** | Blob animations with clip-path text transitions is a premium combo. Upgrade Three.js + Vite, port GLSL imports to vite-plugin-glsl. Codrops quality is high — worth the modernization effort. |

---

### Component 12 — The Substance — Diamond Refraction (R3F v4 Legacy)

| Field | Value |
|---|---|
| **Root folder** | the-substance-master |
| **Effect type** | 3D diamond/crystal mesh with BackfaceMaterial + RefractionMaterial; scroll-based Block layout system |
| **Framework** | react-three-fiber v4 beta (LEGACY — v4.0.0-beta.4) |
| **Three.js version** | Via R3F v4 beta (roughly Three.js r120 era) |
| **Renderer** | Via R3F Canvas |
| **GLSL files** | Yes — RefractionMaterial custom shaders |
| **Dependencies** | @react-three/fiber@4.0.0-beta.4, react@17, drei, diamond.glb, RefractionMaterial |
| **Build tool** | Unknown (R3F v4 era used Create React App) |
| **External CDN** | No |
| **Safari compatible** | Likely yes |
| **Mobile feasibility** | Scroll-based Block system may work but glass/refraction is GPU-intensive |
| **Adaptation complexity** | HIGH — R3F v4 beta is 4 major versions behind current v8; breaking API changes across v5→v6→v7→v8; refraction shader concept must be extracted and rebuilt for current R3F or vanilla Three.js |
| **Phantom Code use case** | Luxury product showcases, crystal/glass 3D hero elements, jewellery brand WebGL, high-end material studies |
| **Risks** | R3F v4 beta will NOT run with current React/Three.js without full rewrite; diamond.glb needs to be re-sourced or recreated; BackfaceMaterial technique may conflict with current Three.js material system |
| **Classification** | **REFERENCE ONLY** |
| **Notes** | The refraction/diamond material concept is extremely premium and aligns with Phantom Code luxury direction. However, the codebase is too outdated to adapt — it must be rebuilt from scratch using current R3F v8 + drei `<MeshTransmissionMaterial>`. Use this as visual reference only. |

---

### Component 13 — Morphing 2D Image Sequence (Canvas / No Three.js)

| Field | Value |
|---|---|
| **Root folder** | morphing-2d-demo-main |
| **Effect type** | Canvas-based morphing image sequence playback — pre-rendered frame-by-frame transitions |
| **Architecture** | TypeScript app loads 5 transition sequences × 24 frames each = 120 JPEG images; plays back frames on HTML canvas |
| **Framework** | TypeScript + Vite (NO Three.js, NO WebGL) |
| **Three.js version** | NONE — pure canvas 2D |
| **Renderer** | HTML Canvas 2D API |
| **GLSL files** | None |
| **Dependencies** | TypeScript, vite@5.4.11 |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Canvas scales; 120 JPEG image preload is heavy on mobile networks |
| **Adaptation complexity** | LOW — TypeScript + Vite is clean; main adaptation is swapping transition frame sets and optimizing preloading |
| **Phantom Code use case** | Morphing logo sequences, creative loading transitions, non-WebGL fallback for image morphing, editorial storytelling with pre-rendered frames |
| **Risks** | 120 JPEG preload is a significant network payload — must optimize with WebP conversion and lazy chunk loading; NO WebGL means no real-time shader control; effect quality is pre-baked |
| **Classification** | **REFERENCE ONLY** |
| **Notes** | Misclassified in the WebGL category — this component uses zero WebGL or Three.js. Useful as a reference for pre-rendered morphing sequences and frame playback architecture. For real morphing effects, prefer GLSL transitions in Three.js (see comps 03, 05). |

---

### Component 14 — Grid-Based Mouse Distortion Shader

| Field | Value |
|---|---|
| **Root folder** | files |
| **Effect type** | Grid-subdivided mouse distortion — displacement proportional to mouse velocity within grid cells |
| **Architecture** | Inline Three.js shader; `u_grid` uniform divides texture into cells; `u_mouse` + `u_prevMouse` compute direction; `strength = smoothstep(0.3, 0.0, pixelDistanceToMouse)` |
| **Fragment shader** | `vec2 gridUV = floor(vUv * u_grid) / u_grid;` → `uvOffset = strength * -mouseDirection * u_strength;` |
| **Framework** | Three.js (vanilla, no package.json — CDN or pre-bundled) |
| **Three.js version** | Unknown — no package.json present |
| **Renderer** | WebGLRenderer |
| **GLSL files** | Inline GLSL in script.js |
| **Dependencies** | Three.js only |
| **Build tool** | None (static) |
| **External CDN** | Possibly — no package.json |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Needs touch event on `u_mouse` / `u_prevMouse` uniforms |
| **Adaptation complexity** | LOW — compact single-file implementation; grid shader logic is portable; bundle with Vite |
| **Phantom Code use case** | Image hover distortion on portfolio grids, case study image hover, gallery thumbnail mouse interaction |
| **Risks** | No package.json — determine Three.js version before bundling; CDN import must be replaced with npm package |
| **Classification** | **ADAPT** |
| **Notes** | Grid-cell distortion is a distinctive, controlled distortion effect (unlike free-form displacement). The `u_grid` uniform allows precise control over cell density. Very adaptable. |

---

### Component 15 — Fractal Glass Parallax Image Shader

| Field | Value |
|---|---|
| **Root folder** | dist (pre-compiled Vite) |
| **Effect type** | Fractal glass distortion + mouse parallax on hero image — `fractalGlass()` stripe-based refraction pattern |
| **Architecture** | `fractalGlass(x)` loop across 11 stripe offsets with `displacement()` and `uglassSmoothness`; `smoothEdge()` for edge padding; `parallaxOffset` driven by mouse X position |
| **Key uniforms** | `uParallaxStrength: 0.1`, `uDistortionMultiplier: 10`, `uGlassStrength: 2`, `ustripesFrequency: 35`, `uglassSmoothness: 1e-4`, `uEdgePadding: 0.1`, `lerpFactor: 0.035` |
| **Framework** | Three.js r182 + Vite (bundled in dist/) |
| **Three.js version** | 0.182.0 (REVISION = "182" — most current in this pack) |
| **Renderer** | WebGLRenderer, OrthographicCamera, PlaneGeometry(2,2) |
| **GLSL files** | Inline template literals in bundled JS |
| **Dependencies** | Three.js r182 (bundled), Vite (built) |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes |
| **Mobile feasibility** | Orthographic plane scales perfectly; mouse lerp maps to touch with minimal adaptation |
| **Adaptation complexity** | LOW — modern Three.js, clean shader, single-file adaptation; only change is asset swap and uniform tuning |
| **Phantom Code use case** | Hero image glass/lens distortion, luxury product photography with glass overlay, architectural photography sections, premium image reveal |
| **Risks** | Pre-compiled — no raw source files; must work from bundled code or reverse-engineer shader uniforms (fully readable in dev bundle); mouse-only at present |
| **Classification** | **USE** |
| **Notes** | Most production-ready visual effect in this category. Fractal glass + parallax is a premium, rare-looking combination. r182 (current Three.js). Config object with 7 tunable parameters. The `fractalGlass()` stripe refraction creates a convincing glass/lens panel effect. Immediate use with asset swap. |

---

### Component 16 — SPH Fluid Particle Simulation (Multi-Pass Shadertoy)

| Field | Value |
|---|---|
| **Root folder** | dist (pre-compiled Vite + GLSL buffer files) |
| **Effect type** | GPU-computed Smoothed Particle Hydrodynamics (SPH) fluid simulation — fire/plasma vorticity visualization with mouse disturbance |
| **Architecture** | 4 double-buffers (bufferA/B/C/D) + 1 image buffer; ping-pong FBO; Shadertoy-style `iChannel0-2`, `iResolution`, `iMouse`, `iTime`, `iFrame` uniforms; RESOLUTION_SCALE=2 (2x supersampled) |
| **bufferA** | Particle advection — nearest-neighbor position update, pressure-driven velocity, mouse velocity injection, `#define SPEED` (dt=8.5) and `#define BLASTER` (autonomous center emission) |
| **bufferB/C/D** | Pressure/velocity/density fields — divergence computation, Laplacian diffusion |
| **imageShader** | Vorticity visualization — orange/red fire-like color from `490.*abs(vorticity)` |
| **Framework** | Three.js r182 + Vite (bundled) |
| **Three.js version** | 0.182.0 |
| **Renderer** | WebGLRenderer, multiple WebGLRenderTargets (FloatType), OrthographicCamera |
| **GLSL files** | YES — `bufferA.glsl`, `bufferB.glsl`, `imageShader.glsl` in `dist/files/` (accessible) |
| **Dependencies** | Three.js r182 (bundled), Vite (built) |
| **Build tool** | Vite |
| **External CDN** | No |
| **Safari compatible** | Yes (WebGLRenderer) |
| **Mobile feasibility** | POOR — RESOLUTION_SCALE=2, 4 double-buffers with FloatType render targets; high GPU cost; not suitable for mobile without significant downscaling |
| **Adaptation complexity** | HIGH — multi-pass FBO pipeline is architecturally complex; GPU-intensive; primarily for desktop backgrounds/artistic installations |
| **Phantom Code use case** | Desktop background animation, interactive installation displays, GPU stress-demonstration effects, generative art sections (desktop-only) |
| **Risks** | High GPU cost on mid-range hardware; FloatType RenderTarget requires WebGL2 (standard now but worth checking); vorticity visualization outputs abstract fire/plasma — color system must be fully adapted for Phantom Code palette; RESOLUTION_SCALE=2 must be reduced for performance |
| **Classification** | **REFERENCE ONLY** |
| **Notes** | Technically spectacular — GPU SPH is rare in web components. The GLSL shader files are accessible and well-commented. As a direct-use production component it is too GPU-intensive and too abstract. Use as reference for understanding multi-pass FBO architecture. Consider adapting a reduced-resolution version for a dedicated desktop-only art section. |

---

## Section 4: Classification Summary Table

| # | Name | Classification | Effect Type |
|---|---|---|---|
| 01 | WebGPU Clair-Obscur Gommage | **ADAPT** | Hero reveal / dark-light gommage |
| 02 | WebGL Mouseover Effects | **ADAPT** | Post-FX mouse distortion (3 modes) |
| 03 | Gooey Hover / Gallery Transitions | **ADAPT** | 5-mode gallery WebGL transitions |
| 04 | StickyImageEffect | **ADAPT** | Magnetic sticky image slider |
| 05 | Tutorial Grid | **ADAPT** | WebGL image grid with card materials |
| 06 | R3F Image Reveal | **ADAPT** | React/R3F image reveal with dark/light mode |
| 07 | VFX-JS Text Shadow | **REFERENCE ONLY** | CDN-only ray-march text shadow |
| 08 | DistortedPixels | **ADAPT** | Mouse-velocity pixel distortion |
| 09 | Interactive Particles | **ADAPT** | Image-to-particle repulsion system |
| 10 | SDF Lens Blur | **USE** | SDF lens blur with mouse damp |
| 11 | WebGL Blobs | **ADAPT** | Organic blob animation + clip-path |
| 12 | The Substance (Diamond Refraction) | **REFERENCE ONLY** | Legacy R3F v4 diamond/crystal material |
| 13 | Morphing 2D Image Sequence | **REFERENCE ONLY** | Canvas-based frame morphing (no WebGL) |
| 14 | Grid Mouse Distortion | **ADAPT** | Grid-cell mouse displacement shader |
| 15 | Fractal Glass Parallax | **USE** | Fractal glass + mouse parallax |
| 16 | SPH Fluid Simulation | **REFERENCE ONLY** | Multi-pass GPU fluid / fire visualization |

**Totals:**
| Classification | Count | Components |
|---|---|---|
| USE | 2 | 10, 15 |
| ADAPT | 10 | 01, 02, 03, 04, 05, 06, 08, 09, 11, 14 |
| REFERENCE ONLY | 4 | 07, 12, 13, 16 |
| REJECT | 0 | — |
| NEEDS INSPECTION | 0 | — |
| **TOTAL** | **16** | |

---

## Section 5: Three.js Version Distribution

| Version | Count | Components |
|---|---|---|
| r182 (current — 0.182.0) | 2 | 15, 16 |
| r174 (0.174.0 — WebGPU) | 1 | 01 |
| r168 (0.168.0) | 1 | 05 |
| r165 (0.165.0) | 1 | 10 |
| r122 (0.122.0) | 1 | 02 |
| r117 (0.117.0) | 1 | 04 |
| r112 (0.112.1) | 1 | 03 |
| r99 (0.99.0) | 2 | 09, 11 |
| Via R3F v8 (~r163+) | 1 | 06 |
| Via R3F v4 beta (~r120 era) | 1 | 12 |
| Unknown (no package.json) | 2 | 08, 14 |
| Not Three.js (Canvas 2D) | 1 | 13 |
| Not Three.js (VFX-JS) | 1 | 07 |

**Key insight:** Only comps 15 and 16 use the most current Three.js (r182). Components 01, 05, 06, 10 use reasonably modern versions (r165–r174). Components 03, 09, 11 use significantly outdated versions (r99–r112) requiring major migration work.

---

## Section 6: Renderer / Technology Distribution

| Technology | Count | Components |
|---|---|---|
| WebGLRenderer (standard) | 10 | 02, 03, 04, 05, 08, 09, 10, 11, 14, 15 |
| WebGPURenderer (Three.js WebGPU) | 1 | 01 |
| WebGLRenderer multi-pass FBO | 1 | 16 |
| WebGLRenderer via R3F | 2 | 06, 12 |
| No Three.js (Canvas 2D) | 1 | 13 |
| No Three.js (VFX-JS) | 1 | 07 |

---

## Section 7: GLSL Shader Usage

| Comp | Has GLSL | Shader system | Shader type |
|---|---|---|---|
| 01 | TSL (not raw GLSL) | Three.js TSL node graph | Post-processing + bloom |
| 02 | YES | Custom fragment shader | 3-mode distortion (chroma/zoom/noise) |
| 03 | YES | glslify (5 files) | 5 transition effects |
| 04 | YES | Inline | Sticky image distortion |
| 05 | YES | Inline (CardMaterial) | Card surface shader |
| 06 | YES | Via R3F ShaderMaterial | Image reveal |
| 07 | YES | Inline strings | Ray-march text shadow |
| 08 | YES | Inline Sketch class | Velocity pixel distortion |
| 09 | YES | glslify | Particle vertex/fragment |
| 10 | YES | Custom fragment | SDF lens blur |
| 11 | YES | glsl-noise + glsl-rotate | Organic blob noise |
| 12 | YES | RefractionMaterial | BackFace + refraction |
| 13 | NO | None | Canvas 2D only |
| 14 | YES | Inline script.js | Grid displacement |
| 15 | YES | Inline template literal | Fractal glass parallax |
| 16 | YES | 3 GLSL buffer files | SPH fluid advection + visualization |

---

## Section 8: Dependency Risk Assessment

| Comp | Risk Level | Primary Risk Factors |
|---|---|---|
| 01 | HIGH | WebGPU experimental (~70% support, no Safari), TSL paradigm shift |
| 02 | MEDIUM | Parcel 1.x EOL, Three.js r122 (old), @johh/three-effectcomposer (unmaintained fork) |
| 03 | HIGH | Three.js r112 (very old), GSAP v2 EOL, Webpack 4, glslify |
| 04 | MEDIUM | Parcel 1.x EOL, Three.js r117 |
| 05 | LOW | Modern stack — no significant risks |
| 06 | MEDIUM | Leva debug panel must be stripped, framer-motion bundle weight, R3F vs vanilla choice |
| 07 | HIGH | CDN-only library (runtime internet dependency), VFX-JS unmaintained |
| 08 | LOW-MEDIUM | No package.json (must determine Three.js version), lil-gui must be stripped |
| 09 | HIGH | Three.js r99 (extremely old — 2018), GSAP v2 EOL, Webpack 4, high particle count on mobile |
| 10 | LOW | Modern stack, minimal dependencies |
| 11 | MEDIUM | Three.js r99, Parcel 1.x EOL, glsl-noise/rotate bundler compatibility |
| 12 | HIGH | R3F v4 beta (4 major versions behind), react@17, broken with current Three.js |
| 13 | LOW | Canvas-only, no WebGL, heavy image preload (120 JPEGs) |
| 14 | LOW | No package.json, CDN Three.js must be bundled |
| 15 | LOW | Pre-compiled (no raw source), mouse-only (needs touch) |
| 16 | HIGH | GPU-intensive (4 double-buffers, RESOLUTION_SCALE=2), not mobile-suitable |

---

## Section 9: Build Tool Distribution

| Build Tool | Count | Components |
|---|---|---|
| Vite | 5 | 01, 05, 06, 10, 13 |
| Vite (pre-compiled dist) | 2 | 15, 16 |
| Parcel 1.x (legacy) | 3 | 02, 04, 11 |
| Webpack 4 (legacy) | 2 | 03, 09 |
| Static HTML / no bundler | 2 | 07, 08 |
| Unknown | 1 | 14 |
| Via R3F / CRA | 1 | 12 |

**Key insight:** 7 of 16 components use legacy bundlers (Parcel 1.x, Webpack 4) or no bundler. Only 7 use Vite (including pre-compiled). Every ADAPT component using legacy bundlers needs migration to Vite before integration.

---

## Section 10: Mobile Feasibility Assessment

| Comp | Mobile Ready | Notes |
|---|---|---|
| 01 | Needs fallback | WebGPU not supported in Safari — needs WebGL fallback path |
| 02 | Needs adaptation | Mouse-only distortion — add touch events |
| 03 | Partial | Gallery works; transition triggers need touch |
| 04 | Needs adaptation | Grab/cursor class is mouse-only |
| 05 | Good | Modern responsive grid |
| 06 | Good | React handles responsive |
| 07 | May degrade | Ray-marching GPU cost; CDN dependency |
| 08 | Needs adaptation | Velocity tracking is mouse-only |
| 09 | Needs optimization | Reduce particle density for mobile |
| 10 | Good | Orthographic plane shader scales |
| 11 | Partial | Blobs performant; clip-path works |
| 12 | Partial | Scroll Block system may work; refraction GPU cost |
| 13 | Needs optimization | 120 JPEG preload is heavy on mobile networks |
| 14 | Needs adaptation | Mouse uniforms need touch event |
| 15 | Good with adaptation | Orthographic plane fine; mouse→touch trivial |
| 16 | Poor | 4 double-buffers FloatType too GPU-intensive |

---

## Section 11: Adaptation Effort Matrix

| Component | Effort | Time Estimate | What It Needs |
|---|---|---|---|
| 10 — SDF Lens Blur | **LOW** | 1–2 hours | Asset swap, touch event, Phantom Code uniform tuning |
| 15 — Fractal Glass Parallax | **LOW** | 1–2 hours | Asset swap, touch event, uniform tuning |
| 05 — Tutorial Grid | **LOW** | 2–3 hours | Asset swap, CardMaterial shader style adaptation |
| 14 — Grid Mouse Distortion | **LOW** | 2–3 hours | Bundle with Vite, add touch, asset swap |
| 08 — DistortedPixels | **LOW-MEDIUM** | 3–4 hours | Bundle with Vite, strip lil-gui, add touch |
| 04 — StickyImageEffect | **MEDIUM** | 4–6 hours | Upgrade Three.js, replace Parcel, port shaders |
| 06 — R3F Image Reveal | **MEDIUM** | 4–6 hours | Strip Leva, style system, touch adaptation |
| 02 — WebGL Mouseover | **MEDIUM** | 5–7 hours | Upgrade Three.js, replace Parcel/effectcomposer, modernize |
| 11 — WebGL Blobs | **MEDIUM** | 5–7 hours | Upgrade Three.js r99, replace Parcel, fix glsl-noise imports |
| 01 — WebGPU Gommage | **HIGH** | 8–12 hours | WebGL fallback, TSL adaptation, MSDF font pipeline |
| 03 — Gooey Hover | **HIGH** | 8–12 hours | Full modernization: Three.js r112→r165, GSAP v2→v3, Webpack→Vite, glslify |
| 09 — Interactive Particles | **HIGH** | 8–12 hours | Full modernization: Three.js r99→r165, GSAP v2→v3, Webpack→Vite, particle density tuning |

---

## Section 12: Effect Type Index

| Effect Family | Components |
|---|---|
| Glass / Lens distortion | 10, 15 |
| Post-FX distortion (chroma, zoom, noise) | 02, 08, 14 |
| Gallery / Slider WebGL transitions | 03, 04, 05 |
| Particle systems | 09 |
| Fluid / Physics simulation | 16 |
| Organic form / Blob | 11 |
| Hero page reveal | 01, 06 |
| 3D Material (refraction/crystal) | 12 |
| Text shader effects | 07 |
| Image sequence / morphing | 13 |
| SPH / Fluid | 16 |

---

## Section 13: Phantom Code Use Case Mapping

### Hero Sections
- **Primary:** Comp 01 (WebGPU gommage reveal), Comp 15 (glass parallax hero image)
- **Secondary:** Comp 06 (R3F image reveal), Comp 04 (sticky image hero slider)

### Gallery / Portfolio
- **Primary:** Comp 05 (WebGL image grid), Comp 03 (gallery transitions), Comp 04 (sticky slider)
- **Secondary:** Comp 02 (post-FX hover), Comp 08 (velocity distortion hover), Comp 14 (grid distortion)

### Image Hover Interactions
- **Primary:** Comp 02 (3 distortion modes), Comp 08 (velocity pixel distortion), Comp 14 (grid displacement)
- **Secondary:** Comp 10 (lens blur on hover)

### Background / Ambient Effects
- **Primary:** Comp 11 (organic blobs), Comp 16 (fluid simulation — desktop-only)
- **Secondary:** Comp 01 (WebGPU particles/gommage)

### Typography / Text Effects
- **Reference:** Comp 07 (VFX-JS ray-march text — technique only)

### Generative / Interactive Art Sections
- **Primary:** Comp 09 (image-to-particles), Comp 16 (fluid simulation)
- **Secondary:** Comp 01 (gommage + petals)

### Luxury / Material Showcases
- **Reference:** Comp 12 (diamond refraction — rebuild required)
- **Primary when rebuilt:** Comp 15 (glass), Comp 10 (SDF lens)

### Loading / Transition Sequences
- **Reference:** Comp 13 (frame morphing technique)
- **Primary when rebuilt:** Comp 03 (curtain/reveal shader)

---

## Section 14: Tier Classification for Phantom Code

### Tier 1 — Immediate Use (USE classification)
These components can be used with minimal adaptation:

| Rank | Component | Why |
|---|---|---|
| 1 | **Comp 15 — Fractal Glass Parallax** | Modern r182, single shader, stunning glass effect, LOW effort |
| 2 | **Comp 10 — SDF Lens Blur** | Modern r165, Vite, premium lens blur, LOW effort |

### Tier 2 — High-Value Adaptation (ADAPT, LOW-MEDIUM effort)
Worth building into Phantom Code component library first:

| Priority | Component | Why |
|---|---|---|
| 1 | **Comp 05 — Tutorial Grid** | Modern r168, Vite, clean architecture — lowest-effort ADAPT |
| 2 | **Comp 14 — Grid Mouse Distortion** | Compact shader, elegant grid concept |
| 3 | **Comp 04 — StickyImageEffect** | Premium Ultranoir slider archetype |
| 4 | **Comp 08 — DistortedPixels** | Versatile velocity distortion, multiple variations |
| 5 | **Comp 06 — R3F Image Reveal** | For React projects only |

### Tier 3 — Complex Adaptation (ADAPT, HIGH effort)
High value but require significant modernization investment:

| Priority | Component | Why |
|---|---|---|
| 1 | **Comp 09 — Interactive Particles** | Famous Bruno Imbrizi demo — worth full modernization |
| 2 | **Comp 01 — WebGPU Gommage** | Most advanced cinematic effect — requires WebGPU + fallback |
| 3 | **Comp 03 — Gooey Hover** | 5-mode gallery transitions — high value, high rebuild cost |
| 4 | **Comp 02 — WebGL Mouseover** | Chroma aberration mode is valuable — medium rebuild |
| 5 | **Comp 11 — WebGL Blobs** | Organic blob + clip-path — worth r99→r165 migration |

### Tier 4 — Reference Only (REFERENCE ONLY)
Study for technique; do not use directly:

| Component | What to Study |
|---|---|
| Comp 12 — The Substance | Diamond refraction material concept → rebuild with drei `<MeshTransmissionMaterial>` |
| Comp 07 — VFX-JS Text | Ray-marching GLSL for text shadows → extract technique, ditch library |
| Comp 16 — SPH Fluid | Multi-pass FBO architecture → study for desktop background projects |
| Comp 13 — 2D Morphing | Frame playback pattern → study for non-WebGL morphing fallback |

---

## Section 15: Recommended First Extractions for Phantom Code Homepage

In order of implementation priority (matching Phantom Code homepage needs):

| Priority | Component | Section | Reasoning |
|---|---|---|---|
| 1 | **Comp 15 — Fractal Glass Parallax** | Hero image overlay | Highest visual impact, lowest effort, current Three.js, premium glass aesthetic |
| 2 | **Comp 10 — SDF Lens Blur** | Hero background / image reveal | Rare SDF effect, clean code, Phantom Code cinematic quality |
| 3 | **Comp 05 — Tutorial Grid** | Work/case studies grid | Modern WebGL grid ready for asset swap |
| 4 | **Comp 14 — Grid Mouse Distortion** | Image hover on portfolio | Compact grid displacement, easy to add to existing sections |
| 5 | **Comp 09 — Interactive Particles** | Brand/identity section | Interactive particles from brand image — Phantom Code signature moment |

---

## Section 16: Risks Identified This Phase

| Risk | Severity | Affects |
|---|---|---|
| WebGPU browser support ~70% (no Safari) | HIGH | Comp 01 |
| Three.js r99 is 7+ major versions old — BufferGeometry API changed significantly | HIGH | Comps 09, 11 |
| Three.js r112 — similar API gaps | HIGH | Comp 03 |
| R3F v4 beta is 4 major versions behind v8 — likely broken | HIGH | Comp 12 |
| VFX-JS has no npm package — CDN-only runtime dependency | HIGH | Comp 07 |
| SPH fluid (comp 16) too GPU-intensive for production mobile | HIGH | Comp 16 |
| Parcel 1.x EOL — 3 components need bundler migration | MEDIUM | Comps 02, 04, 11 |
| Webpack 4 EOL — 2 components need bundler migration | MEDIUM | Comps 03, 09 |
| Pre-compiled comps 15/16 have no raw source — shader reverse-engineering required | MEDIUM | Comps 15, 16 |
| glslify imports (comps 03, 09, 11) need Vite GLSL plugin or inlining | MEDIUM | Comps 03, 09, 11 |
| 120 JPEG preload in comp 13 is heavy on mobile | MEDIUM | Comp 13 |
| Mouse-only interaction in 7 components — touch adaptation needed | LOW-MEDIUM | Comps 02, 04, 07, 08, 14, 15, 16 |
| Lil-gui / dat.gui / Leva debug panels — must be stripped before production | LOW | Comps 06, 08, 09 |

---

## Section 17: Notable Technical Discoveries

1. **Three.js WebGPU + TSL** — Comp 01 uses the newest Three.js rendering paradigm. TSL (Three.js Shading Language) replaces raw GLSL with a node-based JS/TS API. This is the future direction of Three.js but is still experimental. Safari exclusion is the main blocker.

2. **Multi-pass FBO architecture (comp 16)** — The SPH simulation uses 4 double-buffers with a ping-pong swap pattern — the same architecture used in large-scale fluid simulations (Shadertoy). The `createDoubleBuffer()` utility is reusable for any GPU compute effect.

3. **fractalGlass() shader (comp 15)** — A loop across 11 stripe offsets creating an accumulative glass-stripe refraction. The 7-parameter config object is production-quality. This is the most directly extractable shader in the category.

4. **TouchTexture pattern (comp 09)** — A canvas 2D texture updated each frame by mouse/touch position, fed as a uniform to the particle vertex shader. This pattern is reusable for any force-field interaction effect and is cleanly separated from the particle system.

5. **Comp 13 is NOT WebGL** — Despite being in the WebGL category, comp 13 uses zero WebGL or Three.js. It is a TypeScript canvas 2D frame-playback system. Possible mislabeling at source.

6. **VFX-JS is CDN-only** — Comp 07 has no npm-installable equivalent. The library is permanently CDN-bound, making it unusable in bundled production builds. The GLSL shaders inside it are accessible and worth studying.

---

## Section 18: Cross-Phase Comparison

This phase vs. prior phases:

| Metric | +40 Scroll | +18 Hero | +17 Mouse | +16 WebGL |
|---|---|---|---|---|
| Total components | 40 | 18 | 17 | 16 |
| USE | 1 | 0 | 1 | 2 |
| ADAPT | 34 | 18 | 11 | 10 |
| REFERENCE ONLY | 5 | 0 | 5 | 4 |
| REJECT | 0 | 0 | 0 | 0 |
| Avg. Three.js version | Mixed | Mixed | Mixed | r99–r182 (widest spread) |
| Legacy bundler risk | Low | Low | Medium | Highest |
| WebGPU presence | No | No | Yes (2) | Yes (1) |
| Non-Three.js components | 0 | 0 | 0 | 2 (canvas, VFX-JS) |

**WebGL category has the widest Three.js version spread** — from r99 (2018) to r182 (current). This category requires the most careful version management before adaptation.

---

## Section 19: Phantom Code Design Standard Alignment

Checking each USE/high-priority ADAPT component against the 14 Phantom Code design qualities:

**Comp 15 — Fractal Glass Parallax**
Premium ✓ | Sharp ✓ | Modern ✓ | Immersive ✓ | Cinematic ✓ | Surreal (subtle) ✓ | Magical ✓ | Spiritually resonant — needs direction | Artistically unique ✓ | High-level ✓ | Technically clean ✓ | Experimental but controlled ✓

**Comp 10 — SDF Lens Blur**
Premium ✓ | Sharp ✓ | Modern ✓ | Immersive ✓ | Cinematic ✓ | Magical ✓ | Technically clean ✓ | Experimental but controlled ✓ | Surreal — partial | 9/14 qualities directly met

**Comp 01 — WebGPU Gommage**
Cinematic ✓ | Magical ✓ | Spiritually resonant ✓ | Surreal ✓ | Artistically unique ✓ | Immersive ✓ | Experimental but controlled ✓ — highest alignment with Phantom Code visual language; blocked only by WebGPU compatibility

**Comp 09 — Interactive Particles**
Magical ✓ | Immersive ✓ | Highly engaging ✓ | Artistically unique ✓ | Surreal ✓ — top performer for engagement and magic quality

---

## Section 20: Confirmations — What Was Not Done

| Confirmation | Status |
|---|---|
| No website was built | CONFIRMED |
| No npm install or package manager commands run | CONFIRMED |
| No build commands run | CONFIRMED |
| No original component files moved | CONFIRMED |
| No files deleted | CONFIRMED |
| Old Master Design files at `~/.claude/master-design/` not touched | CONFIRMED |
| No subagents created | CONFIRMED |
| No files copied into any active website project | CONFIRMED |
| Original code.zip archives not deleted | CONFIRMED |
| Source-only inspection — no code executed | CONFIRMED |

---

## Section 21: Issues Found

| Issue | Component | Severity | Recommendation |
|---|---|---|---|
| Skill file `skills/motion/create-shader-reveal.md` not found | — | LOW | Create this skill file for future shader adaptation work |
| Comp 13 (morphing 2D) has no WebGL — mislabeled in category | 13 | LOW | Note only — component is useful despite mislabeling |
| Comp 15 and 16 delivered as pre-compiled dist — no raw source | 15, 16 | MEDIUM | Dev bundle is unminified and fully readable; GLSL shaders accessible in comp 16 |
| Comp 14 has no package.json — Three.js version indeterminate | 14 | LOW | Inspect bundled code head to determine version, or assume r165+ and test |
| Comp 12 R3F v4 beta is likely broken with current React/Three.js | 12 | HIGH | Classify as REFERENCE ONLY; rebuild diamond effect with current drei |

---

## Section 22: Recommended Next Steps

**Immediate (this week):**
1. Extract comp 15 shader into a standalone Phantom Code utility — `utils/fractal-glass-shader.js`
2. Extract comp 10 SDF lens blur shader — `utils/sdf-lensblur-shader.js`
3. Use both in the Phantom Code homepage hero section

**Short term (next 2 sprints):**
4. Modernize comp 05 (Tutorial Grid) to Phantom Code grid system
5. Modernize comp 14 (Grid Mouse Distortion) with Vite + touch events
6. Begin comp 09 (Interactive Particles) modernization — this is a Phantom Code signature piece

**Medium term:**
7. Create WebGL fallback for comp 01 (WebGPU Gommage) — define which effect runs on Safari
8. Modernize comp 03 (Gooey Hover) — extract the gooey liquid merge shader specifically
9. Build reusable `DoubleBuffer` FBO utility from comp 16 architecture for future GPU compute effects

**Reference library:**
10. Document comp 12 refraction technique — create `reference/diamond-refraction-r3f.md` noting the rebuild path using `<MeshTransmissionMaterial>` from `@react-three/drei`
11. Document comp 07 ray-march GLSL approach in `reference/vfx-js-text-shadow-technique.md`

**Required before this phase's components enter any build:**
- Confirm Three.js version compatibility per component
- Replace legacy bundlers (Parcel 1.x, Webpack 4) with Vite per component
- Strip all debug UI (dat.gui, lil-gui, Leva)
- Add touch event support per component
- Remove all CDN runtime imports

---

## Summary

| Metric | Value |
|---|---|
| Category | +16 Webgl - ThreeJS Effects |
| Components inspected | 16 / 16 |
| USE | 2 (Comp 10, Comp 15) |
| ADAPT | 10 |
| REFERENCE ONLY | 4 |
| REJECT | 0 |
| NEEDS INSPECTION | 0 |
| Highest-priority extraction | Comp 15 (Fractal Glass Parallax) |
| Biggest risk | Comp 01 WebGPU browser support; Comp 09/11 Three.js r99 age |
| Hidden gem | Comp 16 SPH multi-pass FBO — architecturally spectacular, GPU cost limits use |
| Surprise finding | Comp 13 has zero WebGL despite category placement |
| Recommended first build | Comp 15 fractal glass on Phantom Code hero, Comp 10 SDF blur as secondary |

Phase 4 inspection complete.
Next phase: +14 Text Animations (14 components).
