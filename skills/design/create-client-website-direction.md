# Skill — Create Client Website Direction

**Category:** Design
**Purpose:** Produce the complete, locked visual and creative direction for a client website project — combining the master design selection, homepage layout plan, Awwwards quality benchmark, and all rules into a single project direction document that Claude Code can execute from.

---

## When to Use This Skill

Use this skill when:
- A client project is being started and all strategy inputs have been received from ChatGPT
- The direction needs to be formalized before any build begins
- A project needs a complete direction document as the source of truth for execution

This skill runs after:
1. `create-master-design.md` — style selection is complete
2. `create-awwwards-direction.md` — quality benchmark is set
3. `create-homepage-layout.md` — section architecture is planned

Do not run this skill before those three are complete.

---

## Required Inputs

Before executing, confirm these inputs are available:

- Completed master design selection (style combo, typography, motion, image/video direction)
- Completed Awwwards direction (reference list, technique extractions, benchmark statement)
- Completed homepage layout plan (section architecture, placeholder list, component sources)
- Client brief
- Client type
- Project name

If any inputs are missing — stop. Document what is missing. Do not proceed with incomplete inputs.

---

## Step-by-Step Execution

### Step 1 — Confirm All Prior Skills Are Complete

Verify:
- Master design is documented and locked
- Awwwards direction is documented and locked
- Homepage layout plan is documented and locked

Do not proceed without all three.

### Step 2 — Write the Client Website Direction Document

Create a direction document that consolidates all inputs. The document must include:

**Project Identity**
- Project name
- Client name and type
- Studio: Phantom Code

**Visual Direction**
- Core style (name + rationale)
- Support style (name + rationale)
- Rare-use accent (name + usage limit + rationale)
- Style compatibility check (confirm no forbidden combinations were used)

**Experience Standard**
The work must feel:
- Premium — quality that justifies the investment
- Sharp — precise, intentional, nothing accidental
- Modern — current without being trendy
- Immersive — pulls the user into the experience
- Cinematic — composed, directed, atmospheric
- Surreal — unexpected in a controlled way
- Magical — delightful moments, earned transitions
- Spiritually resonant — meaning beyond the surface
- Artistically unique — never derivative, always distinctive
- High-level — refined execution across every layer
- Highly engaging — drives attention, interaction, and return
- Culturally aware — understands context and audience
- Technically clean — no console errors, no layout breaks, no dead code
- Experimental but controlled — risk is taken deliberately, not recklessly

**Typography Direction**
- Heading font
- Body font
- Display font (if applicable)
- Scale logic

**Motion Language**
- Primary easing approach
- Entry/exit animation style
- Scroll behavior
- Hover interaction style

**Image Direction**
- Photography approach
- What is forbidden for this project's imagery

**Video Direction**
- Video content approach
- What is forbidden for this project's video

**Section Architecture**
- Full section list in order
- Visual approach per section
- Component source per section
- Motion behavior per section

**Asset List**
- All named placeholders
- What each placeholder becomes
- Which assets are already available
- Which assets need to be sourced or created

**Component Plan**
- Components built from scratch
- Components being adapted (and from where)
- Awwwards techniques being referenced (and how they are being adapted)

**Quality Benchmark**
- Awwwards quality level this build must reach
- Specific techniques extracted from Awwwards references
- What "done" looks like for this project

**Forbidden Directions**
- What must never appear in this build (from both the brief and the Phantom Code standard)

**Footer Signature**
If this is a client project:
- Confirm the footer signature is planned: **Designed by Phantom Code ® 2026**
- Document the reveal method chosen (cursor proximity, shader, tap/scroll trigger, etc.)
- Confirm mobile-safe trigger is planned

### Step 3 — Save the Direction Document

Save the complete direction document to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\
```

Name it clearly: `[project-name]-direction.md`

### Step 4 — Write the Project Report Entry

Add an entry to the project report confirming:
- Direction document was created
- All required sections are present
- All inputs were confirmed before execution
- Build is ready to begin

---

## Rules

- Direction document must be complete before any code is written
- All three prerequisite skills must be completed before this skill runs
- The footer signature must be planned in the direction document for all client projects
- No direction should be invented — only formalized from confirmed inputs
- The direction document is the source of truth for the entire build

---

## Phantom Code Visual Standard

Every client website direction created by this skill must target work that is:

- **Premium** — quality that justifies the investment
- **Sharp** — precise, intentional, nothing accidental
- **Modern** — current without being trendy
- **Immersive** — pulls the user into the experience
- **Cinematic** — composed, directed, atmospheric
- **Surreal** — unexpected in a controlled way
- **Magical** — delightful moments, earned transitions
- **Spiritually resonant** — meaning beyond the surface
- **Artistically unique** — never derivative, always distinctive
- **High-level** — refined execution across every layer
- **Highly engaging** — drives attention, interaction, and return
- **Culturally aware** — understands context and audience
- **Technically clean** — no console errors, no layout breaks, no dead code
- **Experimental but controlled** — risk is taken deliberately, not recklessly

---

## Common Mistakes to Avoid

- Creating a direction document before all three prerequisite skills are complete
- Inventing direction that was not in the brief
- Forgetting to plan the footer signature for client projects
- Skipping the asset list
- Writing a vague quality benchmark instead of a specific one
- Starting the build without a complete direction document

---

## Completion Checklist

- [ ] All three prerequisite skills confirmed complete
- [ ] Project identity section written
- [ ] Visual direction section written (core + support + accent with rationale)
- [ ] Experience standard confirmed in the document
- [ ] Typography direction documented
- [ ] Motion language documented
- [ ] Image and video direction documented
- [ ] Section architecture documented
- [ ] Asset list documented with placeholders
- [ ] Component plan documented
- [ ] Quality benchmark documented
- [ ] Forbidden directions documented
- [ ] Footer signature planned (client projects only)
- [ ] Direction document saved to outputs/
- [ ] Project report entry written
- [ ] Build cleared to begin
