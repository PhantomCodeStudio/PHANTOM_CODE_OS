# Phantom Code Active Website Project Audit Report

**Date:** 2026-06-07
**Task:** Safe active project audit before any Awwwards component is copied
**Mode:** Read-only inspection plus this report write
**Operating system folder:** `C:\Users\User\Documents\PHANTOM_CODE_OS\`

---

## 1. Files Read Before Audit

| File | Status |
|---|---|
| `claude.md` | READ |
| `wiki/component-system.md` | READ |
| `wiki/visual-direction.md` | READ |
| `wiki/build-standards.md` | READ |
| `wiki/workflow-rules.md` | READ |
| `skills/frontend/build-from-components.md` | READ |
| `skills/motion/create-shader-reveal.md` | READ |
| `outputs/reports/phantom-code-homepage-component-stack-decision-report-v2.md` | READ |

---

## 2. Search Scope

Only the requested locations were inspected:

- `C:\Users\User\Documents\`
- `C:\Users\User\Desktop\`
- `C:\Users\User\Documents\Codex\`

Generated folders were not scanned deeply:

- `node_modules/`
- `.git/`
- `.next/`
- `dist/`
- `build/`
- `output/`

No package scripts were run.

---

## 3. Candidate Phantom Code Website Project Folders Found

| Candidate | Type | Evidence | Assessment |
|---|---|---|---|
| `C:\Users\User\Documents\phantom-code-nextjs\` | Next.js source project | Root `package.json`, `app/`, `components/`, `hooks/`, `lib/`, `public/`, `docs/`, `package-lock.json` | Best active project candidate |
| `C:\Users\User\Desktop\phantom-code-v2\` | Static HTML export/prototype | `index.html`, `assets/`, `netlify.toml`, CDN GSAP, CDN Three importmap | Older static build, not best active source |
| `C:\Users\User\Desktop\phantom-code-netlify\` | Static Netlify export/prototype | `index.html`, `assets/`, `netlify.toml`, CDN GSAP, CDN Three importmap | Older export, not best active source |
| `C:\Users\User\Desktop\phantom-code-immersive-studio\` | Static HTML/CSS/JS prototype | `index.html`, `styles.css`, `app.js`, local vendor GSAP/Three files | Polished static prototype, but not source framework |
| `C:\Users\User\Documents\Codex\Phantom Code\PhantomCode AI\18_Website\phantom-code-interactive\` | Static HTML/CSS/JS prototype | `index.html`, `styles.css`, `app.js`, local vendor GSAP/Three files | Related website prototype, older open-work signal |
| `C:\Users\User\Documents\Codex\Phantom Code\Web\` | Built web export | `index.html` title is `FloorZero | Investor Web Deck` | Not Phantom Code homepage project |
| `C:\Users\User\Desktop\PhantomCode-HQ\` | Obsidian/vault-like folder | `.obsidian`, `Brand/`, `Business/`, `Projects/`, `Stack/` | Knowledge base, not website project |
| `C:\Users\User\Documents\Obsidian Phantom Code HQ\` | Obsidian/vault-like folder | `PhantomCode HQ/` nested folder | Knowledge base, not website project |
| `C:\Users\User\Desktop\PhantomCode-OS\` | OS/vault folder | `.obsidian`, `PHANTOM_CODE_OS/` | OS copy/vault, not active website |
| `C:\Users\User\Documents\Codex\Phantom Code\` | Multi-project workspace | `AGENTS.md`, `jcode/`, `HALO/`, `free-claude-code/`, `PhantomCode AI/` | Workspace, not one active website |

---

## 4. Recommended Active Project Path

**Recommended active project:** `C:\Users\User\Documents\phantom-code-nextjs\`

**Confidence:** High.

**Reason:**

- It is the only strong candidate with a root `package.json`, lockfile, source directories, app router, typed components, hooks, tests, public assets, and project docs.
- It already includes the stack needed for the V2 first 10 components: Next.js, React, GSAP, Lenis, Three.js, React Three Fiber, Tailwind, reduced-motion handling, custom cursor, footer, and shader files.
- The static Desktop builds are useful references, but they rely on CDN/vendor script patterns and do not provide the same controlled source architecture for safe component adaptation.
- `PHANTOM_CODE_OS` is confirmed to be the operating system folder, not the active website project.

---

## 5. Framework Detected

| Area | Detected |
|---|---|
| Framework | Next.js 14.2.35 |
| Router | App Router (`app/layout.tsx`, `app/page.tsx`) |
| Language | TypeScript / TSX |
| UI styling | Tailwind CSS 3.4.1 plus `app/globals.css` |
| 3D rendering | React Three Fiber 8.18.0, Drei 9.122.0, Three.js 0.184.0 |
| Scroll animation | GSAP 3.15.0 + ScrollTrigger |
| Smooth scroll | `@studio-freight/lenis` 1.0.42 |
| State | Zustand 5.0.13 |
| Testing | Vitest 4.1.6 present |

---

## 6. Package Manager Detected

**Package manager:** npm.

Evidence:

- `package-lock.json` exists.
- No `pnpm-lock.yaml` or `yarn.lock` was identified in the root file listing.

---

## 7. Existing package.json Scripts

These scripts are present but were not run:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

Build commands present but not run:

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

---

## 8. Dependencies Relevant to V2 Components

| Dependency | Version in `package.json` | Relevance |
|---|---:|---|
| `gsap` | `^3.15.0` | Compatible with GSAP 3.13+ plugin licensing rule |
| `@studio-freight/lenis` | `^1.0.42` | Smooth scroll present, but package name is deprecated |
| `three` | `^0.184.0` | Modern Three.js; above shader skill r165 minimum |
| `@react-three/fiber` | `^8.18.0` | Existing R3F canvas architecture |
| `@react-three/drei` | `^9.122.0` | Provides `shaderMaterial`, helpers |
| `@react-three/postprocessing` | `^2.19.1` | Existing postprocessing in hero |
| `@react-three/cannon` | `^6.6.0` | 3D physics present |
| `zustand` | `^5.0.13` | Global state for loading, reduced motion, scroll progress |
| `framer-motion` | Not present | Would be a new dependency if required |
| `matter-js` | Not present | T-11 would require a new dependency |
| `splitting` / `splitting.js` | Not present | T-08 would require a new dependency or custom CSS splitter |
| `split-type` | Not present | Only needed if using SplitType-based components |
| `vite-plugin-glsl` | Not present | Not needed for current inline R3F shader, but needed for external `.glsl` imports |

---

## 9. Existing GSAP Version and Plugin Usage

**GSAP version:** `^3.15.0` in `package.json`; `package-lock.json` resolved `gsap-3.15.0`.

**Plugin usage found:**

- `ScrollTrigger` imported from `gsap/ScrollTrigger`.
- `gsap.registerPlugin(ScrollTrigger)` appears in multiple modules:
  - `hooks/useLenis.ts`
  - `components/problem/ProblemSection.tsx`
  - `components/why/WhyPhantom.tsx`
  - `components/services/ServicesSection.tsx`
  - `components/cases/CaseStudies.tsx`
  - `components/footer/MetaballCanvas.tsx`

**No usage found in source scan:**

- `SplitText`
- `ScrambleTextPlugin`
- `MorphSVGPlugin`
- `ScrollSmoother`
- `Observer`
- `Flip`
- `CustomEase`

**Audit note:** GSAP 3.15.0 is compatible with the updated GSAP 3.13+ rule, but plugin import paths for SplitText/ScrambleText must still be verified in the project before adapting T-04 or T-14.

---

## 10. Existing Lenis or Scroll System

| File | Finding |
|---|---|
| `hooks/useLenis.ts` | Creates `new Lenis({ duration: 1.2, easing: ... })` |
| `hooks/useLenis.ts` | Forwards Lenis scroll events to `ScrollTrigger.update()` |
| `components/providers/LenisProvider.tsx` | Initializes Lenis globally around app children |
| `components/nav/Nav.tsx` | Uses native `el.scrollIntoView({ behavior: 'smooth' })`, not Lenis `scrollTo` |

**Risk:** The project uses deprecated `@studio-freight/lenis`; current package name is `lenis`. Do not change it during audit, but record it as a build-prep migration risk.

**Risk:** Native `scrollIntoView({ behavior: 'smooth' })` may conflict with Lenis-owned scroll behavior. For component prep, navigation scrolling should be reviewed before adding more pinned/scroll-driven sections.

---

## 11. Existing Three.js / WebGL Usage

| Area | Evidence |
|---|---|
| Hero | `components/hero/HeroScene.tsx` uses R3F `<Canvas>`, particles, bubbles, bloom, chromatic aberration, vignette |
| Shader material | `lib/shaders/iridescent.ts` defines inline GLSL via Drei `shaderMaterial` |
| Hero meshes | `components/hero/BubbleMesh.tsx` uses custom `iridescentMaterial` |
| Services | `components/services/ServiceChapter.tsx` mounts R3F `<Canvas>` per active chapter |
| Footer | `components/footer/FooterLogo.tsx` uses R3F `<Canvas>` and `TextureLoader` |
| Footer canvas | `components/footer/MetaballCanvas.tsx` uses 2D canvas + GSAP ScrollTrigger |
| Clients | `components/clients/ClientsPlayground.tsx` uses 2D canvas physics-like interactions |

**Existing WebGL architecture:** R3F/Three-based, not vanilla Three.js.

**Important compatibility implication:** W-15 and W-10 from V2 are vanilla Three.js-style shader candidates. They are compatible conceptually with Three.js 0.184, but should be adapted into the existing R3F/Drei shader architecture instead of introducing a separate unmanaged renderer first.

---

## 12. Existing Cursor Layer

| File | Finding |
|---|---|
| `app/globals.css` | `body { cursor: none; }` |
| `components/ui/Cursor.tsx` | Fixed dot + ring cursor following `mousemove` |
| `components/nav/Nav.tsx` and links | Multiple `cursor-none` class usages |
| Static prototypes | More advanced cursor-field patterns exist, but are not in recommended active project |

**Risk:** Current `Cursor.tsx` is mouse-only. It does not check `(pointer: coarse)` and does not hide itself on touch devices. Before adding M-14 or M-03, decide whether to replace the cursor layer or integrate into it.

---

## 13. Existing Animation Architecture

| Layer | Existing architecture |
|---|---|
| Global scroll | Lenis provider + GSAP ScrollTrigger updates |
| Hero intro | `HeroText.tsx` simple GSAP fade/y reveal after loading |
| Loader | `LoadingScreen.tsx` canvas particles + GSAP progress bar/exit |
| Sections | `ProblemSection`, `WhyPhantom`, `ServicesSection`, `CaseStudies`, `MetaballCanvas` use GSAP/ScrollTrigger |
| 3D animation | R3F `useFrame` loops, `reducedMotion` state gates some loops |
| Reduced motion | Zustand `reducedMotion` state plus global CSS media query |

**Risk:** Several components call `ScrollTrigger.getAll().forEach(t => t.kill())` on cleanup. That can kill triggers belonging to other sections when components unmount/remount. Before adding more ScrollTrigger components, use scoped cleanup patterns.

---

## 14. Existing Page / App Routing Structure

| File | Purpose |
|---|---|
| `app/layout.tsx` | Root metadata, globals, grain, scroll progress, cursor, reduced motion, Lenis provider |
| `app/page.tsx` | Single homepage route |
| `app/globals.css` | Global CSS, fonts, cursor, variables, reduced-motion media rule |

Current site is a one-page homepage with section anchors:

- `#problem`
- `#services`
- `#cases`
- `#footer`

No nested pages or route groups were found in the root app listing.

---

## 15. Existing Component Structure

| Folder | Role |
|---|---|
| `components/nav/` | Navigation and magnetic canvas |
| `components/loader/` | Loading screen |
| `components/hero/` | Hero text, scene, bubbles |
| `components/problem/` | Problem narrative |
| `components/services/` | Pinned services chapter system and 3D geometries |
| `components/clients/` | Canvas playground |
| `components/why/` | Metrics/philosophy section |
| `components/cases/` | Pinned case study chapters |
| `components/footer/` | Footer, contact form, footer logo, metaballs |
| `components/ui/` | Cursor, scroll progress, audio toggle |
| `components/providers/` | Lenis and reduced-motion providers |
| `hooks/` | Lenis, reduced motion, mouse parallax, scroll velocity |
| `lib/` | Zustand store, Supabase, audio, physics, shaders |

---

## 16. Asset Folders and Font Loading Structure

| Area | Finding |
|---|---|
| Public images | `public/images/logo.png` |
| Local app fonts | `app/fonts/GeistVF.woff`, `app/fonts/GeistMonoVF.woff` exist |
| Active global font loading | `app/globals.css` imports Google Fonts via `@import url(...)` |
| Fonts used | `Bebas Neue`, `Inter`, `Space Mono` |
| Tailwind font helpers | `.font-bebas`, `.font-mono` in global CSS |

**Risk:** Google Fonts are imported at runtime in CSS. If production hardening requires no runtime font CDN, font loading should be migrated to local assets or `next/font` later.

---

## 17. Existing Responsive Breakpoints

| Source | Finding |
|---|---|
| Tailwind | Uses `lg:` classes such as `grid-cols-1 lg:grid-cols-2` |
| Inline clamp | Hero and headings use `clamp(...)` font sizes |
| Tailwind config | No custom `screens` configured; default Tailwind breakpoints apply |
| Global CSS | Reduced motion media query present |

**Observed gap:** No explicit Phantom Code audit breakpoint set is codified in config. Before build prep, test and document 375px, 768px, 1024px, 1280px, and 1440px expectations per OS standards.

---

## 18. Existing Reduced-Motion / Accessibility Handling

| Area | Finding |
|---|---|
| Hook | `hooks/useReducedMotion.ts` watches `(prefers-reduced-motion: reduce)` |
| Store | `lib/store.ts` stores `reducedMotion` |
| Provider | `ReducedMotionProvider` initializes the hook globally |
| CSS | Global media query reduces animation/transition duration |
| Components | Several GSAP and R3F components read `reducedMotion` |
| Semantic labels | Some sections use `aria-label` |

**Gaps to review before build prep:**

- Custom cursor should disable on coarse pointer or reduced motion.
- Loader canvas should respect reduced motion more explicitly.
- R3F canvas count/performance should be reviewed at mobile breakpoints.
- Footer signature mobile reveal must not be cursor-only.

---

## 19. Existing Footer Implementation

| File | Finding |
|---|---|
| `components/footer/FooterSection.tsx` | Footer section with `id="footer"` |
| `components/footer/MetaballCanvas.tsx` | Canvas metaball layer with cursor dent and ScrollTrigger |
| `components/footer/FooterLogo.tsx` | R3F footer logo |
| `components/footer/ContactForm.tsx` | Contact form |

Current visible footer credit:

```text
Phantom Code © 2025 — Immersive by Design
```

The footer is implemented, but the OS hidden footer signature rule is not implemented.

---

## 20. Hidden Footer Signature Rule Status

**Status:** Not implemented.

Required OS rule:

```text
Designed by Phantom Code ® 2026
```

Required behavior:

- Footer-only placement.
- Minimal and tasteful.
- Hidden/discoverable by default.
- Revealed through cursor proximity, footer interaction, shader effect, distortion, glow, masking, blur reveal, light sweep, particle reveal, or mobile-safe tap/scroll trigger.
- Mobile reveal must not depend on cursor-only interaction.

Current footer uses a normal visible credit and the wrong year/signature format for the OS standard.

---

## 21. Build Commands Present but Not Run

| Command | Source | Status |
|---|---|---|
| `npm run dev` | `package.json` | Present, not run |
| `npm run build` | `package.json` | Present, not run |
| `npm run start` | `package.json` | Present, not run |
| `npm run lint` | `package.json` | Present, not run |

No scripts, builds, package installs, or dev servers were executed.

---

## 22. Risks Before Adapting the First 10 V2 Components

| Risk | Impact | Action before build prep |
|---|---|---|
| Existing app already has a loader, hero, cursor, footer, and WebGL hero | Component prep must be replacement/merge-aware, not additive stacking | Decide which existing systems stay |
| Multiple ScrollTrigger registrations and broad cleanup | New scroll components may break each other | Centralize/scoped GSAP cleanup strategy |
| Deprecated Lenis package name | Future components expect `lenis`, not `@studio-freight/lenis` | Plan migration or compatibility adapter |
| Existing custom cursor is mouse-only | M-14/M-03 may conflict or duplicate cursor UI | Decide cursor ownership before implementation |
| Existing WebGL uses R3F | W-15/W-10 should adapt into R3F rather than unmanaged Three renderer | Write R3F adaptation notes |
| Runtime Google Fonts import | Production hardening may require local fonts | Decide font loading policy |
| Footer signature missing | OS standard unmet | Add later as controlled footer task |
| T-08 requires Splitting.js or equivalent | Dependency not present | Decide dependency vs custom splitter |
| T-14 uses SplitText/Observer style GSAP plugins | Project has GSAP 3.15 but not plugin usage yet | Verify official import paths before build |
| S-29/S-04/H-18/H-04 are DOM/GSAP patterns | Existing app already has sections and loader | Map to existing component boundaries before copying anything |

---

## 23. Compatibility of First 10 V2 Components with Active Stack

| Priority | Component | Compatibility | Notes |
|---:|---|---|---|
| 1 | H-18 Clip-path Slit Expansion | Compatible | GSAP present; should replace or refactor existing `LoadingScreen`, not stack on top |
| 2 | H-04 DIMAAC Horizon Peel | Compatible | GSAP present; must integrate with current `HeroScene` and `HeroText` |
| 3 | T-14 Velocity Marquee + Word Reveal | Mostly compatible | GSAP 3.15 present; SplitText/Observer import verification needed |
| 4 | T-08 Animated Verbs II | Needs dependency or custom implementation | Splitting.js not present |
| 5 | S-29 gsap-pinned-image-mask-reveal | Compatible | GSAP + Lenis present; needs scoped ScrollTrigger cleanup |
| 6 | S-04 FullscreenClipEffect | Compatible | GSAP present; must fit existing section sequence |
| 7 | M-14 SatisfyingCurlyCursor | Compatible but overlaps | Existing `Cursor.tsx` already owns cursor layer |
| 8 | M-03 CursorMaskReveal | Compatible | GSAP present; should probably be footer/hover specific |
| 9 | W-15 Fractal Glass Parallax | Compatible with adaptation | Three 0.184 and R3F present; adapt into R3F shader layer |
| 10 | W-10 SDF Lens Blur | Compatible with adaptation | Three 0.184 and R3F present; adapt into R3F shader layer |

---

## 24. First 10 Components That Need Dependency Changes

| Component | Dependency change needed |
|---|---|
| T-08 Animated Verbs II | Add `splitting`/Splitting.js equivalent or implement a local splitter |
| T-14 Velocity Marquee + Word Reveal | Verify/import GSAP SplitText and Observer from official GSAP 3.15 package |
| W-15 Fractal Glass Parallax | No new Three dependency needed; needs R3F adaptation |
| W-10 SDF Lens Blur | No new Three dependency needed; needs R3F adaptation |
| S-29 / S-04 / H-18 / H-04 / M-03 | No dependency change expected beyond using existing GSAP |
| M-14 | No dependency change expected if implemented as vanilla canvas/React component |

**Separate stack migration risk:** `@studio-freight/lenis` should eventually migrate to `lenis`, but this is not required before a read-only prep report.

---

## 25. First 10 Components That Need Fallbacks Before Implementation

| Component | Required fallback |
|---|---|
| H-18 | Reduced-motion loader path; skip long animation |
| H-04 | Mobile hero reveal with reduced shutter bars or simpler clip reveal |
| T-14 | Reduced-motion text reveal; pause/disable velocity marquee on mobile or reduced motion |
| T-08 | No issue if CSS-only, but stop infinite keyframes on reduced motion |
| S-29 | Mobile non-pinned reveal if ScrollTrigger pinning is heavy at 375px |
| S-04 | Mobile-safe clip-path variation; no scroll-jack feel |
| M-14 | Disable/replace custom cursor on coarse pointer if it conflicts with touch |
| M-03 | Tap or scroll-triggered reveal on mobile; no cursor-only dependency |
| W-15 | Static image or CSS visual fallback if WebGL unavailable or low-power |
| W-10 | CSS blur/static image fallback if WebGL unavailable or low-power |

---

## 26. Is the Project Safe to Begin Controlled Build Prep?

**Decision:** Yes, with restrictions.

The project is safe to begin controlled build prep because:

- It has a modern source project and the right stack.
- It already has GSAP 3.15, Three 0.184, R3F, Lenis, Tailwind, and reduced-motion state.
- The component boundaries are clear enough for a prep pass.

Restrictions before implementation:

1. Do not copy Awwwards code into the project until a component-by-component adaptation plan is written.
2. Decide whether the existing loader, hero, cursor, and footer remain or are replaced.
3. Define a scoped GSAP cleanup standard before adding more ScrollTrigger components.
4. Define cursor ownership before adapting M-14 or M-03.
5. Define R3F adaptation approach for W-15 and W-10.
6. Decide whether to migrate `@studio-freight/lenis` to `lenis`.
7. Implement the hidden footer signature as a separate controlled task, not incidental churn.

---

## 27. Exact Recommended Next Codex Prompt

```text
Continue the Phantom Code Agentic OS workflow.

Working OS folder:
C:\Users\User\Documents\PHANTOM_CODE_OS\

Active website project:
C:\Users\User\Documents\phantom-code-nextjs\

This is controlled build preparation only.
Do not build a website.
Do not install packages.
Do not run npm install.
Do not run build commands.
Do not copy Awwwards components into the active website project.
Do not modify active website files.
Do not move original component files.
Do not delete anything.
Do not touch old Master Design files.
Do not create subagents.

Read first:
C:\Users\User\Documents\PHANTOM_CODE_OS\claude.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\component-system.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\visual-direction.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\build-standards.md
C:\Users\User\Documents\PHANTOM_CODE_OS\wiki\workflow-rules.md
C:\Users\User\Documents\PHANTOM_CODE_OS\skills\frontend\build-from-components.md
C:\Users\User\Documents\PHANTOM_CODE_OS\skills\motion\create-shader-reveal.md
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-homepage-component-stack-decision-report-v2.md
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-active-website-project-audit-report.md

Task:
Create a controlled component preparation report for the first 10 V2 homepage components against the active Next.js project.

For each component:
1. Identify the active project component boundary it would affect.
2. Decide whether it replaces, extends, or is deferred.
3. List required source files to read before implementation.
4. List dependency/import requirements.
5. List mobile and reduced-motion fallback requirements.
6. List risks specific to the current project architecture.
7. State whether it is approved for implementation, approved for later, or deferred.

Create:
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\phantom-code-first-10-component-prep-report.md

Stop after writing the report. Do not build.
```

---

## 28. Final Confirmation Checklist

| Confirmation | Status |
|---|---|
| No website was built | CONFIRMED |
| No packages were installed | CONFIRMED |
| No build commands were run | CONFIRMED |
| No active website files were modified | CONFIRMED |
| No files were moved | CONFIRMED |
| No files were deleted | CONFIRMED |
| No Awwwards components were copied into active project | CONFIRMED |
| Old Master Design files were not touched | CONFIRMED |
| No subagents were created | CONFIRMED |

---

## 29. Summary

The recommended active project is `C:\Users\User\Documents\phantom-code-nextjs\` with high confidence.

The project is a modern Next.js 14 App Router site with GSAP 3.15, Three.js 0.184, R3F, Drei, postprocessing, Lenis, Tailwind, Zustand, reduced-motion handling, a custom cursor, an existing loader, R3F hero, pinned sections, and a footer.

It is safe to proceed to controlled build preparation, but not direct implementation. The next step is a component prep report that maps the first 10 V2 components to existing project boundaries before any code is copied or changed.
