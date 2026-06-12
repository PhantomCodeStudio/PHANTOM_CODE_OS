# Skill — Create Client Delivery Report

**Category:** Client Work
**Purpose:** Write the complete client delivery report for a finished Phantom Code project. Documents what was built, all decisions made, QA results, and what is being delivered. The delivery report is the official handoff document.

---

## When to Use This Skill

Use this skill when:
- A client project build has been completed and QA has passed
- The project is ready to be delivered or handed off to the client
- A formal record of the completed work needs to be created

This skill runs after:
- `final-build-review.md` — QA completed
- `mobile-layout-review.md` — mobile QA completed
- `visual-quality-review.md` — design quality confirmed
- `footer-signature-check.md` — footer signature verified

Do not write the delivery report before all QA passes are complete.

---

## Required Inputs

Before executing, confirm these inputs are available:

- The finalized, QA-passed build
- The project report (accumulated throughout the build)
- All QA check results
- The original client brief
- The approved direction document

---

## Step-by-Step Execution

### Step 1 — Confirm All QA Checks Have Passed

Before writing the delivery report, confirm:
- [ ] Final build review: passed
- [ ] Mobile layout review: passed (375px)
- [ ] Responsive pass: passed (all 5 breakpoints)
- [ ] Visual quality review: passed
- [ ] Footer signature check: passed (client projects only)
- [ ] Zero console errors confirmed

If any QA check has not passed — stop. Do not write a delivery report for an incomplete build. Fix the issues first.

### Step 2 — Write the Project Identity

- Project name
- Client name
- Studio: Phantom Code
- Delivery date: [today's date]
- Project type

### Step 3 — Write the Build Summary

What was built:
- Full list of pages or sections delivered
- Technical stack used
- Key features implemented (preloader, custom cursor, scroll animations, 3D elements, shader reveals, etc.)
- Total build scope

### Step 4 — Write the Visual Direction Summary

Document the confirmed design decisions:
- Core visual style used (name + brief rationale)
- Support style used (name + brief rationale)
- Rare-use accent used (name + where it appears)
- Motion language applied
- Typography used (heading / body / display fonts and sources)

### Step 5 — Write the Component and Asset Record

Document:
- Which components were used and their classification (USE / ADAPT / original build)
- Which Awwwards techniques were referenced (and how they were adapted)
- Which assets were client-provided vs. Phantom Code produced
- Asset inventory for all assets in the build

### Step 6 — Write the QA Results

Document each QA check result:
- Final build review: pass
- Mobile layout review (375px): pass
- Responsive review (5 breakpoints): pass
- Visual quality review: pass
- Footer signature check: pass
- Console errors at delivery: zero

Document any issues that were found during QA and confirmed fixed.

### Step 7 — Write the Footer Signature Record (Client Projects)

- Confirm the signature text: `Designed by Phantom Code ® 2026`
- Confirm the reveal method implemented
- Confirm the mobile reveal method
- Confirm QA result: pass

### Step 8 — Write the Known Issues Section

If any issues exist that were not fixed during the build:
- Document each issue clearly
- Explain why it was not fixed (scope, timeline, dependency)
- Note the recommended fix or next step

If there are no known issues: write "None. All issues identified during build were resolved before delivery."

### Step 9 — Write the Recommended Next Steps

What does the client or studio need to do after delivery:
- Any outstanding assets that need to be sourced
- Any follow-on pages or sections not in this scope
- Any performance optimizations recommended after live deployment
- Any content updates the client needs to make

### Step 10 — Write the Confirmation Section

- [ ] No website was rebuilt for this report — only documented
- [ ] No packages were installed during report writing
- [ ] No files were moved or deleted during report writing
- [ ] All deliverables confirmed present and correct

### Step 11 — Save the Delivery Report

Save to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\[project-name]-delivery-report.md
```

Also save a copy to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\client-deliverables\[project-name]-delivery-report.md
```

### Step 12 — Confirm Delivery

Write the final confirmation statement in the project report:
> "[Project name] has been delivered. All QA checks passed. Delivery report saved to outputs/reports/ and outputs/client-deliverables/. No known issues. Build is complete."

---

## Rules

- Delivery report cannot be written until all QA checks have passed
- Known issues must be documented honestly — do not hide them
- The footer signature must be documented in every client delivery report
- The delivery report must be saved in both outputs/reports/ and outputs/client-deliverables/
- The delivery report is the official completion record — precision and accuracy are required

---

## Common Mistakes to Avoid

- Writing the delivery report before all QA checks have passed
- Omitting known issues to make the report look cleaner
- Forgetting to document the footer signature record
- Saving the report only to reports/ and not to client-deliverables/
- Writing a vague build summary instead of a complete record

---

## Completion Checklist

- [ ] All QA checks confirmed as passed before writing began
- [ ] Project identity written
- [ ] Build summary written (complete section list and features)
- [ ] Visual direction summary written
- [ ] Component and asset record written
- [ ] QA results written (each check individually)
- [ ] Footer signature record written (client projects)
- [ ] Known issues section written (or confirmed as "none")
- [ ] Recommended next steps written
- [ ] Confirmation section written
- [ ] Delivery report saved to outputs/reports/
- [ ] Delivery report saved to outputs/client-deliverables/
- [ ] Final completion confirmed in the project report
