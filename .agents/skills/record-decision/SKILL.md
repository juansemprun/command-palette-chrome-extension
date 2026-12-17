---
name: record-decision
description: >-
  Records or updates architectural, UX, permission, or feature decisions in
  docs/decisions.md using a token-optimized indexed format, and conditionally
  syncs AGENTS.md and docs/architecture.md when active invariants change.
  Use whenever a project decision is made, changed, or superseded, or when the
  user asks to save or document a decision.
---

# Record Architectural Decision

Follow this token-optimized workflow whenever a non-trivial architectural, permission, UI/UX, or workflow decision is made or revised.

## Procedure

1. **Read Only the Index First (Token Budget Guard)**
   - Read lines `1–55` of `docs/decisions.md` using `read_file` (`StartLine: 1, EndLine: 55`).
   - Identify:
     - The next sequential ID (`DEC-XXX`, zero-padded to 3 digits).
     - Whether an existing `Accepted` decision in the same area is being modified or replaced.

2. **Prepare the Entry (High-Signal, Zero Filler)**
   - Format the new entry in 8–12 lines at the bottom of `docs/decisions.md`:
     ```markdown
     ### DEC-XXX: <Concise Imperative Title>
     - **Status:** Accepted · YYYY-MM-DD (or `Accepted · YYYY-MM-DD · Supersedes DEC-YYY`)
     - **Context:** <1-2 lines stating the constraint or problem>
     - **Decision:** <1-2 lines stating the exact choice and primary files affected>
     - **Why & Trade-offs:** <1-2 lines on key benefit + rejected alternative/cost>
     ```

3. **Update `docs/decisions.md`**
   - Read the last ~25 lines of `docs/decisions.md` to get the exact tail anchor for `edit_file`.
   - In a single `edit_file` call (using `Edits`):
     - Append one summary row to the top **Decision Index** table:
       `| [DEC-XXX](#dec-xxx-slug) | Accepted | <Area> | <1-line decision summary> |`
     - Append the full `### DEC-XXX` block at the end of the file.
     - **If superseding `DEC-YYY`:** update `DEC-YYY`'s index row status to `Superseded by DEC-XXX` and read/update only `DEC-YYY`'s `- **Status:**` line.

4. **Conditional Sync (Only Read/Edit What Changed)**
   - **`AGENTS.md`**: Edit **only** if an active coding rule, permission boundary, or architectural invariant changed. Never copy historical rationale into `AGENTS.md`.
   - **`docs/architecture.md` / `docs/assets/*.svg` / `docs/index.html`**: Edit **only** if one of the core runtime flows (trigger/fallback, Shadow DOM stacking, or shared UI/message loop) changed behavior.

5. **Verify**
   - Confirm the new index row anchor matches the `### DEC-XXX: ...` heading slug and `AGENTS.md` remains concise (< 100 lines).
