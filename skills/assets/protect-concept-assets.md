# Skill: Protect Concept Assets

**Category:** Assets
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Protect Phantom Code concept assets, brand materials, and original creative work from accidental overwrite, deletion, or misuse. Concept assets are irreplaceable creative work — losing them is not recoverable from a report.

## When To Use
- Before any task that involves file operations in the outputs/ or raw/ folders
- When a build task might overwrite existing visual assets
- When moving or reorganising files in the OS vault
- When a new project is being set up that reuses visual assets from a previous project
- When an AI tool or automated process might touch the OS vault

## What Counts As A Concept Asset

Concept assets are:
- Original generative images created for a specific client or project
- Original video or motion graphics created for a project
- Brand identity files — logos, color system exports, typography samples
- Unreleased or in-progress campaign visuals
- Original GLSL shaders written for a specific Phantom Code effect
- 3D models or scene files created for a specific project
- Prompt files used to generate unique assets (IMAGE_PROMPT_BANK, VIDEO_PROMPT_BANK)

Concept assets are NOT:
- Awwwards raw downloads
- Stock or licensed imagery from external sources
- Downloaded template components
- Duplicated or archived copies clearly marked as backups

## Step-by-Step Execution

### Step 1 — Identify what is at risk
Before any file operation that could affect the OS vault or active project assets:
- List which files or folders are in the path of the operation
- Identify any file that is a concept asset by the definitions above
- Confirm whether the operation touches outputs/, raw/, wiki/, or skills/

### Step 2 — Verify before writing
Before overwriting any file:
- Read it first
- Confirm it does not contain concept asset content
- If it does: stop and check with the user before proceeding

### Step 3 — Never delete without instruction
Do not delete any file in the OS vault without explicit user instruction. This includes:
- Do not delete raw/ files even if they appear duplicated
- Do not delete outputs/ reports — they are the project record
- Do not delete wiki/ files — they are the source of truth
- Do not delete skills/ files — they are the execution layer

### Step 4 — Never move without instruction
Do not move files between folders without explicit user instruction. Moving a file breaks any report or wiki reference that points to it.

### Step 5 — Never overwrite concept assets
If a task requires placing a new file where a concept asset already exists:
- Stop
- Report what was found
- Ask the user how to proceed

### Step 6 — Document what was protected
In any report following a task that involved file operations: include a confirmation section listing which concept assets were identified and confirmed protected.

## Naming Rules For New Outputs
When creating new asset files, use a naming pattern that makes them clearly identifiable:

- Client project assets: CLIENT-NAME_ASSET-TYPE_DESCRIPTOR.ext
  Example: LANDELA_HERO-IMAGE_DARK-NEON-01.jpg
- Phantom Code brand assets: PHANTOM_ASSET-TYPE_DESCRIPTOR.ext
  Example: PHANTOM_LOGO_XENON-VARIANT.svg
- Generative prompt outputs: PROJECT_STYLE_SEQUENCE-NUMBER.ext
  Example: LANDELA_DARK-CINEMATIC-NEON_001.jpg

Never use generic names like image.jpg, output.mp4, or final.png for concept assets.

## Common Mistakes To Avoid
- Running a write or delete operation on a folder without reading it first
- Assuming a file is safe to overwrite because it has a generic name
- Moving files to tidy up the folder structure without instruction
- Not including a protection confirmation in task reports
- Treating raw/ files as disposable — they may contain reference material used in active projects
- Letting an AI tool write files into the outputs/ folder without verifying what is already there

## Completion Checklist
- [ ] Files at risk were identified before any operation
- [ ] All files read before any write or delete
- [ ] No concept asset was overwritten without explicit instruction
- [ ] No file was deleted without explicit instruction
- [ ] No file was moved without explicit instruction
- [ ] Protection confirmation documented in task report
- [ ] New outputs follow the naming convention
