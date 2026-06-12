# Skill — Fix Import Errors

**Category:** Frontend
**Purpose:** Diagnose and resolve import errors, broken asset paths, missing dependencies, and build failures in a Phantom Code project. Ensures zero console errors before any build is declared complete.

---

## When to Use This Skill

Use this skill when:
- The build produces errors related to imports, missing modules, or broken paths
- The console shows 404s for assets, scripts, or stylesheets
- A component fails to render because of a missing or incorrectly referenced import
- The browser console shows errors before the build is declared complete

---

## Required Inputs

Before executing, confirm these inputs are available:

- The full error message (console output, terminal output, or browser console)
- The file that produced the error
- The project directory structure

If the error message is unavailable — read the console or terminal output first before attempting a fix.

---

## Step-by-Step Execution

### Step 1 — Read the Full Error Before Acting

Read the complete error message. Do not guess at the cause before reading:
- What file is throwing the error?
- What is it trying to import?
- What is the exact error message?
- Is it a missing module, a wrong path, a missing file, or a type error?

Do not attempt a fix until the error is fully understood.

### Step 2 — Classify the Error Type

Classify the error before fixing:

**Missing module error**
- Package is not installed
- Package name is incorrect
- Package is installed but not accessible

**Broken file path error**
- Asset path is incorrect (case sensitivity, wrong directory)
- File was moved or deleted
- Relative path is wrong

**Missing file error**
- A file referenced by an import does not exist
- A file was renamed and references were not updated

**Type or syntax error inside an import**
- Named export does not match what is being imported
- Default export is being imported as named or vice versa

**CDN or external resource error**
- External URL is broken or unavailable
- CDN link references a version that no longer exists

### Step 3 — Fix the Root Cause

Fix the actual root cause — not a workaround:

For missing modules:
- Verify if the package should already be installed. If yes — reinstall.
- If the package is authorized and missing — use the `install-missing-packages` skill.

For broken file paths:
- Find the actual file location
- Update the import path to match the real location
- Check for case sensitivity (Windows paths are not case-sensitive but deployment environments often are)

For missing files:
- Determine if the file was deleted accidentally or was never created
- Create or restore the file if it is needed
- Update references if the file was renamed

For export mismatch:
- Check the file being imported
- Confirm whether it uses a default export or named exports
- Update the import statement to match

For CDN errors:
- Check if the URL is still valid
- Replace with a working version or install the package locally

### Step 4 — Verify the Fix

After fixing:
- Run the build
- Open the browser and check the console — zero errors permitted
- Confirm the component or asset loads correctly
- Check that the fix did not introduce a new error elsewhere

### Step 5 — Document the Fix

In the project report, document:
- What the error was
- What caused it
- What was fixed
- What was verified after the fix

---

## Rules

- Never declare an import error fixed without verifying the build
- Zero console errors is the standard — do not accept warnings as acceptable
- Never use a workaround that hides the error instead of fixing it
- Always document the fix in the project report
- If the error is caused by a missing package — use `install-missing-packages.md` skill

---

## Common Mistakes to Avoid

- Guessing the fix before reading the full error message
- Fixing the symptom instead of the root cause
- Suppressing console errors instead of eliminating them
- Not verifying the fix after making changes
- Forgetting to check if the fix introduced new errors elsewhere

---

## Completion Checklist

- [ ] Full error message was read before any fix was attempted
- [ ] Error type was classified correctly
- [ ] Root cause was identified (not a symptom)
- [ ] Fix was applied to the root cause
- [ ] Build runs successfully after the fix
- [ ] Console shows zero errors after the fix
- [ ] Fix did not introduce new errors elsewhere
- [ ] Fix documented in the project report
