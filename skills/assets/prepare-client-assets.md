# Skill — Prepare Client Assets

**Category:** Assets
**Purpose:** Receive, index, classify, and prepare client-provided assets for use in a Phantom Code build. Ensures client assets are protected, correctly formatted, and documented before being imported into any build.

---

## When to Use This Skill

Use this skill when:
- A client has provided assets (logo files, brand photography, fonts, documents, videos)
- Client assets need to be prepared before a build can begin
- Client-provided assets need to be checked for format, resolution, or quality issues
- The project asset index requires client assets to be catalogued

---

## What Are Client Assets

Client assets are any files provided by or on behalf of the client:
- Logo files (SVG, PNG, AI, PDF)
- Brand photography (portraits, product images, location shots)
- Brand fonts or typography files
- Brand colors, guidelines, or design system documents
- Video content
- Copy, content documents, or text files

Client assets are protected by default. They may not be modified, moved, or deleted without instruction.

---

## Required Inputs

Before executing, confirm these inputs are available:

- The client's provided files or the location where they have been received
- The project brief identifying what assets the client has provided
- The approved section architecture (to know which sections need which assets)

---

## Step-by-Step Execution

### Step 1 — Receive and Locate Client Assets

Confirm where client assets have been placed:
- `raw/client-notes/` — client documents, notes, and references
- Project-specific folder (if one has been created)
- Or confirm they are in another specified location

If client assets have not been received yet — stop. Document what is outstanding and wait for receipt.

### Step 2 — Audit the Assets

For every client asset received:
- Confirm the file opens and is not corrupted
- Confirm the format is appropriate for web use (or identify what conversion is needed)
- Check image resolution: is it sufficient for the intended use at all breakpoints?
- Check video format and codec: is it web-compatible?
- Check logo files: is an SVG version available? (SVG is required for scalable logo use)

Quality checks per type:

**Logos:**
- Preferred: SVG or high-resolution transparent PNG
- Acceptable: PDF or AI (will need export to SVG/PNG)
- Unacceptable: Low-resolution rasterized logo — flag for replacement

**Photography:**
- Check: is the resolution sufficient for hero or full-screen use? (minimum 2000px wide for hero)
- Check: is the image correctly color-graded, or does it need post-processing?
- Check: is there a signed model release for portrait photography? (flag if unclear)

**Fonts:**
- Check: are the font files in web-compatible format (WOFF2, WOFF, TTF)?
- Check: is there a license for web use?

**Video:**
- Check: is it MP4 with H.264 encoding? (required for cross-browser web video)
- Check: is the resolution appropriate? (1080p recommended, 4K may need compression)
- Check: is the file size manageable for web performance?

### Step 3 — Prepare Assets for Web Use

For assets that need preparation:
- Export logos to SVG from AI or PDF sources (note: do not alter the design)
- Optimize images: compress to an appropriate file size without visible quality loss
- Convert video to MP4/H.264 if not already in that format
- Convert fonts to WOFF2 format if only TTF is provided

Document every conversion and transformation made. Do not alter the design of any client asset.

### Step 4 — Classify Each Client Asset

In the asset index, classify each client asset:
- **Available — ready to use**: Correct format, sufficient quality, can be imported
- **Available — needs preparation**: See Step 3 transformations
- **Protected — do not modify**: Design or content must remain unchanged
- **Outstanding — not yet received**: Documented as missing

### Step 5 — Map Assets to Sections

For each section in the layout plan:
- Confirm which client assets belong to which section
- Update the placeholder list — replace placeholders with confirmed asset names
- Note if any sections still require client assets that have not been received

### Step 6 — Document in the Project Report

Write to the project report:
- List of all client assets received
- Format and quality check result for each asset
- Transformations applied (if any)
- Missing assets still outstanding
- Total assets ready for use vs. total still needed

---

## Rules

- Client assets must never be modified in design or content without explicit approval
- Logos must never be stretched, distorted, or recolored
- Portrait photography must not be cropped in ways that alter the subject's presentation without approval
- All client assets must be documented in the asset index
- Missing client assets must be flagged in the project report — do not begin sections that need them

---

## Common Mistakes to Avoid

- Using low-resolution client logos because "it looks fine at small size"
- Modifying client photography without explicit instruction
- Importing client fonts without checking web licensing
- Beginning sections that depend on client assets that have not been received
- Forgetting to document asset transformations in the report

---

## Completion Checklist

- [ ] All received client assets located and listed
- [ ] Every asset audited for format, resolution, and quality
- [ ] Logos confirmed available in SVG or high-resolution transparent PNG
- [ ] Fonts confirmed in web-compatible format with web license
- [ ] Video confirmed in MP4/H.264 format
- [ ] All necessary transformations applied and documented
- [ ] Client assets classified in the asset index
- [ ] Assets mapped to sections in the layout plan
- [ ] Missing assets flagged in the project report
- [ ] No client asset design or content was modified without instruction
- [ ] Client asset status documented in the project report
