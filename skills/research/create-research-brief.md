# Skill — Create Research Brief

**Category:** Research
**Purpose:** Structure and document a research brief for a Phantom Code project or internal inquiry. Creates a clear, focused research question set that can be uploaded to NotebookLM or given to ChatGPT for strategy development.

---

## When to Use This Skill

Use this skill when:
- A project requires research before strategy or design decisions are made
- A client brief needs to be analyzed and broken into research questions
- An internal Phantom Code project requires competitive or creative research
- ChatGPT or NotebookLM needs a structured input to begin research work

---

## Required Inputs

Before executing, confirm these inputs are available:

- The topic or subject requiring research (from a client brief, ChatGPT prompt, or user instruction)
- The purpose of the research (what decision will this research inform?)
- The output format expected (summary document, Q&A, competitor analysis, visual direction notes, etc.)

If the purpose is unclear — stop. Research without a clear purpose produces noise, not insight.

---

## Step-by-Step Execution

### Step 1 — Define the Research Purpose

Before writing any questions, write one sentence that answers:
- What decision does this research need to inform?

Example:
> This research informs the visual direction and messaging approach for a Johannesburg-based luxury property development client targeting high-net-worth buyers aged 35–55.

If this sentence cannot be written clearly — the research purpose is not yet defined. Clarify before proceeding.

### Step 2 — Define the Research Scope

Define:
- What industry or sector is being researched?
- What competitors or reference points are relevant?
- What audience or cultural context needs to be understood?
- What is explicitly out of scope for this research?

### Step 3 — Write the Research Questions

Write focused research questions in these categories (as applicable):

**Industry and Market**
- What are the current trends in this industry?
- Who are the leading competitors and what do they communicate?
- What is the cultural or economic context of this market?

**Audience**
- Who is the target audience?
- What does the audience value?
- What does the audience distrust or reject?
- What cultural or generational context shapes the audience's expectations?

**Visual and Brand**
- What visual direction does the leading competition use?
- What visual direction is overused in this category (to avoid)?
- What visual direction is underutilized and could be distinctive?

**Content and Messaging**
- What tone of voice does the audience expect?
- What messaging frameworks are common in this category?
- What messaging could differentiate the client?

**Technical**
- Are there specific platform, device, or accessibility requirements for this audience?
- What performance or technology constraints are relevant?

### Step 4 — Define the Output Format

Specify what format the research output should be in:
- Summary document (key findings in prose)
- Structured Q&A (question + answer per research question)
- Competitor analysis table
- Visual direction notes
- Messaging framework draft

### Step 5 — Specify the Research Destination

Where will this research be conducted and stored?
- NotebookLM: upload the brief as a source document, query against it
- ChatGPT: paste the research brief as a strategy prompt
- Manual research: brief is a guide for manual web/competitor research

### Step 6 — Write and Save the Research Brief

Write the complete research brief to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\[project-name]-research-brief.md
```

The brief must include:
- Research purpose (one sentence)
- Research scope
- All research questions by category
- Output format requested
- Research destination

### Step 7 — Document in the Project Report

Add an entry to the project report confirming:
- Research brief was written
- Topic, scope, and purpose
- Where the brief was saved
- What research tool will receive it

---

## Rules

- Research must have a defined purpose before questions are written
- Questions must be specific — not general ("what do people like about luxury brands?" is not useful)
- The brief must be saved to outputs/ and documented in the project report
- Research is a ChatGPT and NotebookLM task — Claude Code executes this skill but does not conduct the research itself

---

## Common Mistakes to Avoid

- Writing research questions before defining the purpose
- Writing vague questions that produce vague answers
- Forgetting to define the output format
- Not specifying where the research will be conducted
- Not saving the brief to outputs/

---

## Completion Checklist

- [ ] Research purpose defined in one sentence
- [ ] Research scope defined
- [ ] Research questions written by category
- [ ] Output format specified
- [ ] Research destination specified
- [ ] Research brief saved to outputs/
- [ ] Project report entry written confirming the brief is complete
