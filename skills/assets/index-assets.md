# Skill: Index Assets

**Category:** Assets
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Catalogue, classify, and index raw asset collections — Awwwards components, image packs, video packs, or any incoming reference material. Every asset must be classified before it is used in a build. No raw asset enters a build unclassified.

## When To Use
- When new Awwwards component packs or asset archives arrive
- When a raw folder needs to be catalogued before a build task
- When a component classification report needs to be created or updated
- When an asset has been used and its classification needs to be recorded

## Inputs Required
- Path to the raw asset folder
- Asset type: Awwwards components / images / video / mixed
- Whether a previous index report exists for this pack

## Classification System

Every asset receives exactly one of these five classifications:

| Classification | Meaning |
|---|---|
| USE | Can be used directly with minimal adaptation — aligns with Phantom Code visual system |
| ADAPT | Good reference, needs visual and/or technical adaptation before use |
| REFERENCE ONLY | Useful for behavior/technique reference — do not copy code or assets |
| REJECT | Does not meet Phantom Code quality standard — do not use |
| UNKNOWN | Not yet inspected — must be inspected before use |

No asset may remain UNKNOWN in a completed index. Every asset in a final index report must have a classification.

## Step-by-Step Execution

### Step 1 — Read any existing index or inspection report
If a previous report exists for this asset pack, read it first. Do not re-classify assets that are already classified unless their classification needs to be updated.

### Step 2 — List all assets in the folder
Scan the folder and list every file or subfolder. Note: file name, file type, estimated complexity (Low/Medium/High), and any obvious issues (missing files, broken archives, encoding errors).

### Step 3 — Inspect each asset
For each asset, inspect:
- What does it do? (visual effect, interaction, layout)
- What dependencies does it require? (GSAP, Three.js, external packages, CDN imports)
- Does it conflict with the active project stack?
- Does it require a package not already in the active project?
- Is it visually aligned with the Phantom Code design standard?
- Does it use any CDN or private plugin URL that is not acceptable?

### Step 4 — Classify each asset
Assign one classification from the system above. Document the reason for each classification.

### Step 5 — Write the index report
Save the report to: outputs/reports/

Report must include:
1. Pack name and path
2. Total asset count
3. Classification breakdown (USE: X, ADAPT: X, REFERENCE ONLY: X, REJECT: X, UNKNOWN: 0)
4. Per-asset table with: name, classification, dependencies, risk level, notes
5. Recommended next actions
6. Any blocked assets and why

### Step 6 — Verify completeness
Every asset in the folder must appear in the report. UNKNOWN count must be zero in a completed report.

## Common Mistakes To Avoid
- Using an asset before classifying it
- Classifying assets as USE without checking dependencies
- Leaving UNKNOWN assets in a completed index
- Not noting CDN imports — these are a blocker for production use
- Treating REFERENCE ONLY assets as ADAPT — reference means the code/assets are not copied
- Not documenting rejection reasons — future sessions need to know why

## Completion Checklist
- [ ] Any existing index report read before starting
- [ ] All assets in the folder listed
- [ ] Every asset inspected for dependencies, compatibility, visual alignment
- [ ] Every asset classified — no UNKNOWN remaining
- [ ] Report saved to outputs/reports/
- [ ] Report includes per-asset table with classification and risk level
- [ ] Recommended next actions documented
- [ ] No asset entered a build during this skill execution
