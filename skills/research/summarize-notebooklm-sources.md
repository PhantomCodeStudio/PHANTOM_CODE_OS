# Skill — Summarize NotebookLM Sources

**Category:** Research
**Purpose:** Structure how NotebookLM research outputs are received, summarized, and integrated into the Phantom Code project workflow. Ensures research findings from NotebookLM are correctly processed and documented before informing any design or build decision.

---

## When to Use This Skill

Use this skill when:
- NotebookLM has returned research findings that need to be processed
- A project brief mentions research that was conducted in NotebookLM
- Research notes from NotebookLM need to be converted into actionable design or strategy inputs
- A project requires research findings to be documented in the OS before they inform any decision

---

## What NotebookLM Is and Is Not

**NotebookLM is:**
- A source-grounded research tool that returns answers based on documents you have uploaded to it
- The primary cloud research memory for Phantom Code
- The correct tool for analyzing client documents, research papers, reference materials, and project briefs

**NotebookLM is not:**
- A strategy tool — its findings must be interpreted by ChatGPT before becoming strategy
- A design decision-maker — it informs decisions, it does not make them
- A source of truth for the OS — wiki/ is the source of truth

Research from NotebookLM informs decisions. It does not override the wiki or the approved direction.

---

## Required Inputs

Before executing, confirm these inputs are available:

- The NotebookLM research output (copy/export from NotebookLM)
- The research brief that was used to generate the output
- The project the research belongs to

---

## Step-by-Step Execution

### Step 1 — Receive the NotebookLM Output

Confirm:
- What questions were asked?
- What documents were the answers grounded in?
- What is the confidence level of the answers? (NotebookLM indicates when answers are grounded vs. inferred)

Do not treat low-confidence or inferred answers as established fact.

### Step 2 — Organize the Findings

Group the findings by the research question categories from the research brief:
- Industry and Market findings
- Audience findings
- Visual and Brand findings
- Content and Messaging findings
- Technical findings

For each finding, note:
- The specific answer or insight
- The source document it came from (if NotebookLM cited it)
- Whether the finding is direct (sourced) or inferred

### Step 3 — Filter for Relevance

Not all research findings are equally relevant. For each finding, ask:
- Does this directly inform a decision that needs to be made?
- Is this a confirmed finding or an inference?
- Does this contradict anything in the approved direction? If yes — flag it for ChatGPT review

Remove or deprioritize findings that:
- Are too general to be actionable
- Repeat what is already known from the brief
- Are inferred rather than grounded in the source documents

### Step 4 — Write the Research Summary

Write a structured summary document. Include:

**Project:** [Project name]
**Research source:** NotebookLM
**Research brief reference:** [Link to the brief saved in outputs/]
**Date:** [Date the research was conducted]

For each category:
- Key findings (bulleted, concise)
- Sourced findings vs. inferred findings clearly labeled
- Any contradictions or gaps that need further investigation

### Step 5 — Identify Actionable Inputs

From the summary, extract the research findings that will directly inform decisions:

- Visual direction inputs: findings that suggest what the design should feel like, what to avoid, what competitors are doing
- Messaging inputs: findings that suggest tone, vocabulary, or positioning
- Audience inputs: findings that reveal what the audience values or distrusts
- Technical inputs: findings that reveal platform, device, or performance requirements

Write these as direct inputs to the ChatGPT strategy prompt or the direction document.

### Step 6 — Save the Research Summary

Save to:
```
C:\Users\User\Documents\PHANTOM_CODE_OS\outputs\[project-name]-research-summary.md
```

### Step 7 — Document in the Project Report

Add an entry to the project report confirming:
- Research summary was written
- Key findings documented
- Actionable inputs identified
- Where the summary was saved

---

## Rules

- NotebookLM findings are inputs — they do not override the wiki or the approved direction
- Inferred findings must be labeled as inferred — not presented as confirmed research
- Research summaries must be saved to outputs/ and documented in the project report
- ChatGPT interprets research into strategy — Claude Code documents and structures it

---

## Common Mistakes to Avoid

- Treating NotebookLM inferences as confirmed facts
- Using research findings to override an already-approved direction without flagging it
- Not distinguishing sourced findings from inferred ones
- Not identifying the actionable inputs from the research
- Not saving the research summary to outputs/

---

## Completion Checklist

- [ ] NotebookLM output received and confirmed
- [ ] Findings organized by research question category
- [ ] Sourced vs. inferred findings clearly labeled
- [ ] Irrelevant findings filtered out
- [ ] Research summary written
- [ ] Actionable inputs identified
- [ ] Research summary saved to outputs/
- [ ] Project report entry written confirming the summary is complete
