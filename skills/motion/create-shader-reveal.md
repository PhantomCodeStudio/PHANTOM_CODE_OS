# Skill: Create Shader Reveal

**Category:** Motion
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Build or adapt a GLSL shader or WebGL reveal effect inside the Phantom Code R3F architecture. Shaders must be adapted into the existing React Three Fiber scene — never mounted as a separate vanilla Three.js renderer.

## When To Use
- When implementing a WebGL shader reveal for hero, background, or transition
- When adapting an Awwwards WebGL reference (W-15, W-10, or similar)
- When adding shader-based material to an existing R3F component
- When a visual effect requires GPU-driven distortion, lens blur, or fractal reveal

## Inputs Required
- Active R3F scene component path (e.g. components/hero/HeroScene.tsx)
- Existing shader files path (e.g. lib/shaders/)
- Target visual effect: material, plane overlay, or postprocessing pass
- Mobile and reduced-motion fallback strategy (must be defined before implementation)
- GPU budget: what other shaders/particles are already active in the scene

## Step-by-Step Execution

### Step 1 — Read all relevant files
Read in full before editing:
- HeroScene.tsx (or target R3F scene)
- Existing shader files in lib/shaders/
- package.json (confirm Three.js, R3F, Drei, postprocessing versions)
- useReducedMotion hook
- useMouseParallax hook (if shader responds to pointer)

### Step 2 — Define the shader approach
Choose exactly one approach:
- R3F material: shaderMaterial via Drei — use for mesh-bound effects
- R3F plane overlay: fullscreen ShaderMaterial plane — use for fullscreen distortion
- Postprocessing pass: via @react-three/postprocessing — use for lens blur, color grade, SDF

Rule: Do not create a second WebGL renderer/canvas. Adapt into the existing R3F scene.

### Step 3 — Define uniforms
Name uniforms clearly and consistently:
- uTime: float — animation clock
- uMouse: vec2 — normalized pointer position
- uResolution: vec2 — viewport size
- uProgress: float — scroll or transition progress
- uTexture: sampler2D — if texture input is needed

Update uniforms in the R3F useFrame hook, not in a separate rAF loop.

### Step 4 — Port the GLSL
When adapting from Awwwards source:
- Never copy the JavaScript wrapper — only reference the GLSL logic
- Rewrite the JavaScript/Three.js setup in R3F patterns
- Replace raw THREE.ShaderMaterial with Drei shaderMaterial or R3F equivalent
- Verify all uniform names match between JS and GLSL

### Step 5 — Define and implement fallbacks
Before any shader code: define the fallback.
- Mobile/low-power fallback: static image, CSS gradient, or plain color — no WebGL
- Reduced motion fallback: freeze uTime at 0, disable mouse parallax, render static state
- No-WebGL fallback: CSS-only background that does not crash the page

Detection for mobile/low-power:
  const isLowPower = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  || navigator.hardwareConcurrency <= 2

### Step 6 — Verify GPU budget
List all active GPU workloads in the scene before adding the new shader:
- Particle systems
- Existing postprocessing passes
- Other shaderMaterial meshes

If the GPU budget is uncertain: implement the shader with a performance monitor (stats.js or R3F perf) before merging.

### Step 7 — Verify cleanup
On component unmount: dispose of shader materials, geometries, and textures. Use R3F useEffect cleanup or Drei's built-in disposal.

## Phantom Code Visual Standards
Shaders must feel:
- Cinematic — composed, atmospheric, not demo-like
- Controlled — uniform ranges are bounded, no infinite distortion
- Brand-accurate — use Phantom Code material language: iridescent, xenon refraction, black/yellow contrast
- Performant — 60fps on desktop at 1280px, graceful on mobile

Never use: generic demo shaders without adaptation, effects that obscure readable text, shaders that crash on mobile without a fallback, noise patterns with no design rationale.

## Common Mistakes To Avoid
- Mounting a second vanilla Three.js renderer alongside R3F — causes two GPU contexts
- Updating uniforms in a separate rAF loop instead of R3F useFrame
- Not defining the mobile fallback before implementation
- Copying JavaScript wrapper code from Awwwards source — must be rewritten in R3F patterns
- Not disposing shader materials on unmount — memory leak
- Stacking too many postprocessing passes without checking GPU budget
- Not freezing uTime on reduced motion — shader continues animating

## Completion Checklist
- [ ] All relevant files read in full before editing
- [ ] No second WebGL renderer created
- [ ] Shader approach defined: material / plane / postprocessing pass
- [ ] Uniforms named consistently and updated in useFrame
- [ ] GLSL ported — JavaScript wrapper rewritten in R3F patterns
- [ ] Mobile/low-power fallback implemented before shader code
- [ ] Reduced motion freezes shader at static state
- [ ] GPU budget reviewed before adding new pass
- [ ] Shader material disposed on unmount
- [ ] 60fps verified on desktop
- [ ] No false completion declared
