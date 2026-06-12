# Skill: Responsive Pass

**Category:** Frontend
**Standard:** Precision, focus, and care. Do not declare complete without verification.

## Purpose
Run a structured responsive QA pass on any Phantom Code component, section, or full page. Ensures every layout works correctly across the five required breakpoints without overflow, clipping, or broken typography.

## When To Use
- After building or editing any component that has layout or typography
- Before declaring any task complete
- When a QA rules check is required
- When a section is reported as visually broken on any device size

## Inputs Required
- File path of the component or page being reviewed
- Active project path
- Whether the project is running locally

## Step-by-Step Execution

### Step 1 — Read the component
Read the target file in full before doing anything. Identify all layout containers, typography elements, fixed/absolute elements, overflow properties, and animations that affect layout.

### Step 2 — Check each breakpoint

Required breakpoints:
| Breakpoint | Width  | Device baseline  |
|------------|--------|-----------------|
| Mobile S   | 375px  | iPhone SE       |
| Tablet     | 768px  | iPad portrait   |
| Laptop     | 1024px | Small laptop    |
| Desktop    | 1280px | Standard desktop|
| Wide       | 1440px | Large desktop   |

At each breakpoint verify:
1. No horizontal overflow
2. No content clipping
3. No layout breaking — columns stack, grids reflow
4. Typography scales correctly via clamp()
5. Tap targets minimum 44px on mobile
6. Spacing is proportional
7. Fixed/absolute elements do not overlap readable content
8. z-index stack is correct
9. Footer signature reveal works on mobile via tap or scroll — not cursor-only
10. cursor:none does not break mobile pointer behavior

### Step 3 — Check overflow explicitly
For every section: verify overflow-x:hidden at the right container level, no child is wider than its parent, fixed/absolute elements are not escaping stacking context.

### Step 4 — Check animation at mobile
At 375px and 768px: animations must not cause layout shift, WebGL/canvas must have mobile fallbacks, prefers-reduced-motion must produce readable static content, no animation requires hover to reveal content.

### Step 5 — Check typography
All headings readable at minimum 16px equivalent. clamp() minimum must not cause overflow. Line lengths max ~75 characters at wide breakpoints. Letter-spacing on uppercase mono labels must not overflow narrow screens.

### Step 6 — Document findings
List every issue with file/line, breakpoint, description, and recommended fix. If no issues: state "No responsive issues found at any breakpoint."

## Common Mistakes To Avoid
- Declaring complete after only checking desktop (1280px)
- Missing the 375px check — mobile is always hardest
- Forgetting overflow-x — one wide child breaks the entire layout
- Treating cursor:none as harmless on mobile — it breaks native pointer
- Not checking footer signature mobile fallback
- Using fixed pixel font sizes instead of clamp()
- Not verifying 44px tap targets on touch breakpoints

## Completion Checklist
- [ ] File read in full before checking
- [ ] All five breakpoints checked (375, 768, 1024, 1280, 1440)
- [ ] Horizontal overflow checked at every breakpoint
- [ ] Typography scaling verified
- [ ] Tap targets checked at 375px and 768px
- [ ] Animations checked for mobile fallback and reduced motion
- [ ] Footer signature mobile reveal checked if footer was in scope
- [ ] All findings documented honestly
- [ ] No false completion declared
