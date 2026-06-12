# Skill — Install Missing Packages

**Category:** Frontend
**Purpose:** Install missing packages required for a Phantom Code build in a controlled, documented manner. Ensures no package is installed without instruction and every installation is recorded.

---

## When to Use This Skill

Use this skill when:
- A build error occurs due to a missing package
- The project brief or ChatGPT has explicitly instructed a package to be installed
- A component requires a dependency that is not yet present

Do not install packages without an explicit instruction or a confirmed missing dependency.

**Constraint:** Claude Code must not install packages without instruction. This skill only applies when package installation has been authorized by the project brief, ChatGPT, or a confirmed build error.

---

## Required Inputs

Before executing, confirm these inputs are available:

- The package name that needs to be installed
- The reason the package is needed
- Confirmation that the package is authorized (from brief, ChatGPT, or build error)
- The project directory where the package will be installed

If the package is not authorized — stop. Do not install it. Report what is missing and wait for instruction.

---

## Step-by-Step Execution

### Step 1 — Confirm Authorization

Before installing anything, confirm:
- Who or what authorized this installation? (Brief / ChatGPT / build error)
- Is the package the correct one for the task?
- Is there an alternative already installed that could serve the same purpose?

If authorization is unclear — stop and request confirmation.

### Step 2 — Check if the Package Already Exists

Before installing, check:
- Is the package already in `package.json` or `requirements.txt`?
- Is it installed but not imported correctly?
- Is it available through an existing dependency?

If the package is already present — diagnose the import error instead of reinstalling.

### Step 3 — Install the Package

Run the appropriate install command for the project type:
- Node/React/Next: `npm install [package-name]`
- Python: `pip install [package-name]`

Document the exact command used.

### Step 4 — Verify the Installation

After installation:
- Check that the package appears in `package.json` / `requirements.txt`
- Import the package in the relevant file and confirm no errors
- Run the build and confirm the error is resolved
- Check the console for new errors introduced by the package

### Step 5 — Document the Installation

In the project report, document:
- Package name and version installed
- Why it was installed
- Who authorized it
- Build status before and after installation

---

## Rules

- Never install a package that was not authorized
- Always check if the package already exists before installing
- Always document every package installation in the project report
- Always verify the build after installation — do not assume success
- Never install multiple unauthorized packages to "solve" a problem — diagnose the root cause

---

## Common Mistakes to Avoid

- Installing a package without checking if it is already present
- Installing a package that was not requested or authorized
- Failing to verify the build after installation
- Installing packages as a shortcut to avoid diagnosing the real error
- Forgetting to document the installation in the report

---

## Completion Checklist

- [ ] Authorization confirmed before any installation
- [ ] Confirmed package was not already installed
- [ ] Install command documented
- [ ] Package appears in package.json or requirements.txt
- [ ] Package imported correctly without errors
- [ ] Build runs successfully after installation
- [ ] Console checked — no new errors introduced
- [ ] Installation documented in project report
