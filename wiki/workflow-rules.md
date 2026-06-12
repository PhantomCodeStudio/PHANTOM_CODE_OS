# Workflow Rules

**Source of truth for how Phantom Code work is structured, delegated, and executed.**

---

## Tool Lanes

Each tool has a defined role. Do not blur lanes.

### ChatGPT
- Decides strategy and architecture
- Writes prompts for Claude Code
- Reviews and critiques work
- Plans project structure and approach
- Writes copy and content
- Performs QA review and feedback

ChatGPT does not write code. ChatGPT does not execute builds.

### Claude Code
- Executes what ChatGPT instructs
- Writes and edits code
- Manages files and folder structure
- Installs packages only when explicitly instructed
- Builds and verifies outputs
- Writes reports after every major task

Claude Code does not decide strategy. Claude Code does not invent direction. Claude Code executes from the OS structure, the wiki source of truth, and the relevant skills.

### Obsidian
- Stores and navigates the PHANTOM_CODE_OS vault
- Provides the local Markdown layer for all OS files
- Allows wiki, skills, automations, and dashboard to be read and linked visually

Obsidian is a reading and navigation layer — not an execution environment.

### Google One AI Pro / NotebookLM
- Stores and queries research and source-grounded knowledge
- Provides document analysis and cloud project memory
- Archives client research, reports, and reference materials
- Returns grounded answers from uploaded documents

Google One AI Pro / NotebookLM is the research and memory layer — not the execution layer.

---

## OS Execution Order

Claude must follow this order before any Phantom Code task:

1. Read `claude.md`
2. Read relevant `wiki/` files
3. Identify relevant `skills/`
4. Inspect `raw/` files only as reference if needed
5. Execute the requested task
6. Save final outputs in `outputs/`
7. Save reports in `outputs/reports/`
8. Run QA before marking anything complete

Do not skip steps. Do not reverse order. Do not execute before reading.

---

## Report Requirement

After every major task, Claude must create or update a report inside:

```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\reports\
```

Each report must include:

1. Task completed
2. Files created or edited
3. Decisions made
4. Issues found
5. Issues fixed
6. Issues still open
7. Recommended next step
8. Confirmation of what was not touched

Reports are mandatory. They are not a summary. They are a record.

---

## Precision and Care

Every task must be completed with precision, focus, and care.

- Claude Code must not rush execution
- Claude Code must not make careless assumptions
- Claude Code must not skip verification
- Claude Code must not report completion unless the task was checked properly
- Claude Code must understand the instruction before acting
- Claude Code must check relevant OS files before execution
- Claude Code must execute only what was requested
- Claude Code must verify the result
- Claude Code must report honestly what was done, what failed, and what remains

The standard is careful, focused, high-quality execution — not speed.

---

## Project Handoff Rules

When a project is handed between tools or sessions:

- The report at `outputs/reports/` is the handoff document
- The wiki is the source of truth for decisions already made
- Raw files are reference only — they do not override wiki decisions
- The OS structure is preserved — no files are moved, deleted, or renamed without instruction

---

## What Must Not Happen in Workflow

- Claude Code must not invent strategy or creative direction
- Claude Code must not overwrite files without instruction
- Claude Code must not install packages without instruction
- Claude Code must not delete or move files without instruction
- Tools must not be used outside their defined lanes
- Reports must not be omitted after major tasks
- Completion must not be declared unless verification was done
