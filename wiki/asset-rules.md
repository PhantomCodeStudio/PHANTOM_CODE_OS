# Asset Rules

**Source of truth for how Phantom Code assets must be handled, stored, and protected.**

---

## Core Rule

Assets are not interchangeable. Every asset has a context, an owner, and a purpose. Handle them accordingly.

---

## raw/ Assets

Assets inside `raw/` are **reference material only**.

- Do not treat raw assets as approved or final
- Do not use raw assets directly in builds without explicit instruction
- Do not assume raw assets represent the current approved direction
- Do not overwrite raw assets — they are an archive of reference material
- raw/ exists to hold unprocessed material that may inform work but has not been approved for use

If an asset from raw/ is needed for a build, confirm approval first, then copy it to the appropriate output location. Do not work directly from raw/.

---

## Concept Assets

Concept assets are protected.

- Do not overwrite concept assets under any circumstances
- Do not move concept assets without explicit instruction
- Do not use concept assets in client builds unless explicitly approved
- Concept assets represent unreleased creative direction — treat them as confidential

If a concept asset is damaged, moved, or deleted accidentally — report it immediately.

---

## Album Assets

Album assets belong to specific artist projects and releases.

- Album assets must only be used in the project they were created for
- Do not reuse album artwork, cover images, or release materials across projects
- Do not compress or resize album assets without explicit instruction
- Album assets are not generic stock imagery — treat them as original creative work

---

## Logos and Brand Assets

- Logos must not be stretched, distorted, recolored, or misused
- Do not apply effects to logos without explicit instruction
- Do not use low-resolution versions of logos in production
- Do not place logos against conflicting backgrounds without approval
- Logo clear space rules must be observed at all sizes

---

## Client Assets

- Client assets must not be overwritten under any circumstances
- Client assets must not be shared across projects
- Do not compress or alter client assets without explicit instruction
- If a client asset is corrupt or missing, report it — do not substitute without approval

---

## Asset Indexing

All assets used in a project must be indexed before use.

An asset index must include:

1. Asset name and file type
2. Source (raw/, client-provided, generated, purchased)
3. Approved use context
4. Any restrictions on use
5. Location in the project file structure

Do not begin a build using unindexed assets. Index first, then build.

---

## Asset Protection Summary

| Asset Type | May overwrite? | May move? | May reuse across projects? |
|---|---|---|---|
| raw/ reference | No | No | No |
| Concept assets | No | No | No |
| Album assets | No | No | No |
| Logos | No | Only with instruction | No |
| Client assets | No | No | No |
| Generated outputs | With instruction | With instruction | With approval |
