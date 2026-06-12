# Skill — Create Client Website Plan

**Category:** Client Work
**Purpose:** Produce the complete project execution plan for a client website build — combining the client brief, research findings, visual direction, and technical approach into a single structured plan that Claude Code can execute from.

---

## When to Use This Skill

Use this skill when:
- A client brief has been finalized and the project is ready to move into planning
- Research has been completed and a direction is being formalized
- ChatGPT has produced a strategy and it needs to be translated into an execution plan
- The project is about to begin and all inputs need to be consolidated into a build plan

This skill runs after:
1. `create-client-brief.md` — brief is complete
2. `create-research-brief.md` and `summarize-notebooklm-sources.md` — research is done (if applicable)
3. `create-master-design.md` — visual direction is locked
4. `create-awwwards-direction.md` — quality benchmark is set
5. `create-homepage-layout.md` — layout is planned

Do not create a build plan before these inputs are available.

---

## Required Inputs

Before executing, confirm these inputs are available:

- Finalized client brief
- Approved visual direction (master design)
- Awwwards quality benchmark
- Homepage layout plan (section architecture)
- Asset index (or asset list confirming what is available and what is outstanding)
- Technical stack confirmation (React, Next.js, Vanilla JS, etc.)

If any inputs are missing — stop. Document what is missing. Do not write a plan for an incomplete project.

---

## Step-by-Step Execution

### Step 1 — Confirm All Prerequisites Are Complete

Verify each prerequisite is documented:
- [ ] Client brief exists and is complete
- [ ] Visual direction is locked (master design document exists)
- [ ] Awwwards benchmark is defined
- [ ] Homepage layout plan exists (sections in order)
- [ ] Asset index exists (or initial asset list)
- [ ] Technical stack is confirmed

### Step 2 — Write the Project Identity Section

- Project name
- Client name
- Studio: Phantom Code
- Project type
- Delivery location (where the final output will be saved)

### Step 3 — Write the Visual Direction Summary

Pull from the master design document:
- Core style (name + one-sentence rationale)
- Support style (name + one-sentence rationale)
- Rare-use accent (name + usage limit)
- Motion language (one-sentence description)
- Typography direction (heading / body / display fonts)

### Step 4 — Write the Technical Plan

Document:
- Framework and tech stack
- Build command and output location
- Any required packages (only those already authorized)
- Component sources (downloaded components, Awwwards references, original builds)
- Hosting or delivery environment (if known)

### Step 5 — Write the Section Build Order

From the homepage layout plan, create the build order:
- List sections in the order they will be built (not necessarily the order they appear on the page — preloader and hero typically first, then content sections, footer last)
- For each section: name, component source, asset dependency, motion behavior

### Step 6 — Write the Asset Plan

From the asset index:
- List all assets that are ready for use
- List all assets that need preparation
- List all assets that are outstanding (blocking certain sections)
- Note placeholder names for missing assets

### Step 7 — Write the QA Plan

Confirm which QA skills will be run and in what order:
- `final-build-review.md` — mandatory for all builds
- `mobile-layout-review.md` — mandatory for all builds
- `visual-quality-review.md` — mandatory for all builds
- `footer-signature-check.md` — mandatory for all client builds
- `responsive-pass.md` — mandatory for all builds

### Step 8 — Write the Footer Signature Plan

For client projects:
- Confirm the footer signature is planned: `Designed by Phantom Code ® 2026`
- Confirm the reveal method
- Confirm the mobile fallback approach

### Step 9 — Write the Delivery Plan

Document:
- Where the final build output will be saved
- What files will be delivered to the client
- What the delivery report will include

### Step 10 — Save the Website Plan

Save to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\[project-name]-website-plan.md
```

### Step 11 — Document in the Project Report

Add an entry confirming:
- Website plan was written
- All prerequisites were confirmed
- Plan is ready for build to begin

---

## Rules

- A build plan cannot be created without all prerequisites being complete
- Do not invent any direction not already confirmed in the prerequisite documents
- The footer signature must be planned in every client project plan
- The QA plan must include all mandatory QA skills
- The plan must be saved to outputs/ and documented in the project report

---

## Common Mistakes to Avoid

- Writing a plan before the visual direction is locked
- Inventing technical decisions not confirmed by ChatGPT or the brief
- Skipping the asset plan — builds without a clear asset map run into blockers
- Forgetting the footer signature in the plan
- Not confirming all prerequisites before writing the plan

---

## Completion Checklist

- [ ] All prerequisites confirmed as complete
- [ ] Project identity section written
- [ ] Visual direction summary written
- [ ] Technical plan written
- [ ] Section build order written
- [ ] Asset plan written
- [ ] QA plan written
- [ ] Footer signature plan written (client projects)
- [ ] Delivery plan written
- [ ] Website plan saved to outputs/
- [ ] Project report entry written confirming plan is complete
- [ ] Build cleared to begin
