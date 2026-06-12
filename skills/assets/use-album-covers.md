# Skill — Use Album Covers

**Category:** Assets
**Purpose:** Apply the correct rules when using album cover artwork in a Phantom Code build. Ensures album assets are only used for their associated project, are not misattributed, and are handled with the care required for artist work.

---

## When to Use This Skill

Use this skill when:
- A project uses album cover artwork as a visual asset
- An album cover needs to be imported into a build
- A project involves music artist portfolio or streaming-related content
- A question arises about whether an album cover can be used in a specific context

---

## What Are Album Assets

Album assets are:
- Cover artwork created for or associated with a specific music release or artist
- Photography or artwork used in an album, EP, or single release
- Assets stored in `raw/album-assets/`

Album assets are project-specific and artist-specific. They are not general-purpose design assets.

---

## Required Inputs

Before executing, confirm these inputs are available:

- The album cover file or reference
- The project the album cover belongs to
- Confirmation that this project is the same project the album cover was created for

If the project connection is unclear — stop. Do not use the asset until the connection is confirmed.

---

## Album Asset Rules

These rules are absolute:

1. **Album assets may only be used for the project they belong to.** An album cover created for Artist A may not be used in a build for Artist B or a Phantom Code studio project.

2. **Album assets may not be repurposed without explicit instruction.** If an album cover was used as a hero image for a streaming page, it cannot be reused as a background texture in a different section without explicit approval.

3. **Album assets must not be cropped, recolored, or distorted without explicit instruction.** Scaling and responsive sizing are acceptable. Design manipulation requires approval.

4. **Album assets in `raw/album-assets/` are reference only** unless explicitly cleared for production use.

5. **Album assets must be included in the project asset index** before use.

---

## Step-by-Step Execution

### Step 1 — Confirm Project Association

Before using any album cover:
- Confirm which artist and which release the cover belongs to
- Confirm the current project is for the same artist and release
- Confirm there is no overlap with another project

If the project association is unclear — stop. Flag for user review.

### Step 2 — Check the Asset Classification

In the project asset index, confirm the album cover's classification:
- Is it listed as **available — ready to use**?
- Is it listed as **protected — do not use without approval**?
- Is it listed as **reference only**?

Do not use the asset until its classification is confirmed as available for the current project.

### Step 3 — Apply the Asset

Use the album cover only in the contexts approved by the project brief:
- Document where it is used (which section, which component)
- Document how it is used (hero image, thumbnail, grid item, background)
- Confirm the use does not violate any of the album asset rules above

### Step 4 — Verify the Asset Renders Correctly

After applying:
- Confirm the image loads correctly
- Confirm the image is not stretched or distorted at any breakpoint
- Confirm the image does not overflow its container
- Confirm responsive sizing is correct at 375px, 768px, 1024px, 1280px, 1440px

### Step 5 — Document the Usage

In the project report, document:
- Which album cover was used
- Which project and artist it belongs to
- Where it is used in the build
- The classification that authorized its use

---

## Rules

- Album covers may only be used for the project they belong to
- Album covers in raw/ are reference only unless explicitly cleared
- No manipulation (crop, recolor, distort) without explicit approval
- All album cover usage must be documented in the project report
- If unsure about association — stop and ask

---

## Common Mistakes to Avoid

- Using an album cover from one artist in a project for a different artist
- Treating raw/ album assets as ready-to-use without checking their classification
- Recoloring or distorting album artwork to "fit" the design
- Forgetting to document album cover usage in the report
- Assuming an album cover is approved for a project without confirming it

---

## Completion Checklist

- [ ] Album cover's artist and project association confirmed
- [ ] Current project is the same project the cover belongs to
- [ ] Asset classification confirmed (available — not protected or reference only)
- [ ] Asset used only in approved contexts
- [ ] Image renders correctly at all breakpoints
- [ ] No stretching, distortion, or overflow
- [ ] Usage documented in the project report
