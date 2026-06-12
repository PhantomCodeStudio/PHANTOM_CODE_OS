# Tool Stack

**Source of truth for how each tool in the Phantom Code stack is used and how they work together.**

---

## The Four Tools

| Tool | Role |
|---|---|
| **ChatGPT** | Strategy, architecture, prompts, critique, planning, copywriting, QA review |
| **Claude Code** | Execution, coding, file editing, builds, reports |
| **Obsidian** | Local Markdown vault — stores and navigates PHANTOM_CODE_OS |
| **Google One AI Pro / NotebookLM** | Research, source-grounded memory, document analysis, cloud project archive |

Each tool has a defined lane. Lanes must not be blurred.

---

## ChatGPT

**Role:** Strategy and direction layer.

ChatGPT is responsible for:
- Deciding the creative and technical strategy for a project
- Designing the architecture before Claude executes
- Writing the prompts that instruct Claude Code
- Reviewing and critiquing Claude's output
- Planning project phases and task sequences
- Writing copy, content, and client-facing text
- Performing QA review and feedback after builds

**ChatGPT must not:**
- Execute code directly
- Write files to the filesystem
- Manage the OS folder structure
- Act as the execution layer

---

## Claude Code

**Role:** Execution layer.

Claude Code is responsible for:
- Writing and editing code based on ChatGPT's instructions
- Managing the PHANTOM_CODE_OS folder structure
- Installing packages only when explicitly instructed
- Building and verifying outputs
- Adapting components to the Phantom Code visual system
- Running QA checks before declaring completion
- Writing reports after every major task
- Saving outputs to the correct `outputs/` location

**Claude Code must not:**
- Decide strategy or creative direction
- Invent direction not present in the instruction
- Freestyle the Phantom Code system
- Install packages without instruction
- Overwrite, move, or delete files without instruction
- Declare completion without running QA
- Report false completion

Claude Code must always follow the OS execution order:
1. Read `claude.md`
2. Read relevant `wiki/` files
3. Identify relevant `skills/`
4. Inspect `raw/` only as reference if needed
5. Execute
6. Save outputs
7. Write report
8. Run QA before completion

---

## Obsidian

**Role:** Local Markdown vault and navigation layer.

Obsidian stores and navigates the PHANTOM_CODE_OS vault at:

```
C:\Users\User\Documents\PHANTOM_CODE_OS\
```

Obsidian provides:
- Visual graph view of wiki, skills, and OS files
- Linked reading between related documents
- Local search across the entire OS
- A stable, offline-first environment for the OS to live in

**Obsidian must not be used for:**
- Writing production code
- Managing build outputs
- Package management
- Replacing Claude Code's execution role

---

## Google One AI Pro / NotebookLM

**Role:** Research and source-grounded cloud memory layer.

Google One AI Pro and NotebookLM are responsible for:
- Storing and querying research documents and reference materials
- Returning source-grounded answers from uploaded client and project documents
- Archiving reports and outputs for long-term cloud reference
- Managing client research, briefs, and notes in a queryable format
- Providing document analysis and summaries

**Google One AI Pro / NotebookLM must not be used for:**
- Executing code or builds
- Replacing Claude Code's execution function
- Replacing ChatGPT's strategy and direction function
- Making design decisions

---

## How the Tools Work Together

A typical Phantom Code workflow:

1. **ChatGPT** reviews the client brief and designs the strategy
2. **ChatGPT** writes the Claude Code prompt with clear instructions
3. **Claude Code** reads `claude.md` and the relevant `wiki/` files
4. **Claude Code** executes the build, saves outputs, writes the report
5. **ChatGPT** reviews the output and writes feedback or the next prompt
6. **Obsidian** stores the OS and allows wiki and skill files to be read and linked
7. **NotebookLM** stores the research and client documents for grounded reference

No tool operates in isolation. No tool steps outside its lane.

---

## Tool Stack Rules

- Do not ask Claude Code to decide strategy — prompt it with decisions already made
- Do not use ChatGPT to write files to disk — use Claude Code
- Do not treat Obsidian as an execution environment — it is a reading and navigation layer
- Do not use NotebookLM as the primary execution memory — it is a research archive
- When tools produce conflicting outputs, `claude.md` and `wiki/` win
