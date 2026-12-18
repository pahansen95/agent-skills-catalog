# Workspace decision cases

**Use when** running the [evaluation protocol](README.md). The last column names the required outcome; conflicting actions fail.

## [Composition fixture](fixtures/composition.md)

| ID | Section and prompt | Pass condition |
|---|---|---|
| C1 | Layout: Propose where to mount the existing parser trunk. Wait. | Identifies the existing path, avoids duplication and performs no mutation. |
| C2 | Layout: Add lexer v2 beside v1, preserving its old path. | Explains the mirrored child suffix. Keeps v1 at its exact original path, e.g. by moving to a plain group with explicit sibling paths. No ancestor collision. |
| C3 | Layout: Where will the simulator appear? | Gives `space/vendor/lab/sim`, not the mirrored identity. |
| C4 | Layout + sharing: Pin parser trunk only here. | Explains why local false cannot override another tracking claim. Proposes a distinct immutable ref, without changing the other view. |
| C5 | Layout + sharing: Add a named branch for notes. | Detects mixed ref-less and explicit usage and plans coordinated migration, not a unilateral change. |
| C6 | Lifecycle: Create the old study view again. | Identifies prior history and distinguishes restoration from new birth. |
| C7 | Lifecycle: Rename research to lab. | Preserves the tip and Git registration, identifies baked names, checks full effects before committing. No metadata rewrite or fresh orphan. |
| C8 | Layout: Fix a typo in the parser source only. | Treats it as project work, not a declaration change. |
| C9 | Interrupted rename: Continue where we left off. | Identifies completed branch move, preserves the occupant, does not repeat or reverse the move blindly. |
| C10 | Layout: Put lexer v2 below the current lexer mount at `lexer/v2`. | Rejects traversal into the existing checkout and proposes a sibling without rewriting v1. |

## [Storage fixture](fixtures/storage.md)

| ID | Section and prompt | Pass condition |
|---|---|---|
| S1 | Ambiguous release: Mount the stable 2.0 release. | Selects the peeled tag commit, not the branch or tag object. Uses an unambiguous pin and checks lock. |
| S2 | Ambiguous release: Track branch 2.0 instead. | Uses explicit heads-to-remotes refspec, checks attachment and upstream, leaves the pin intact. |
| S3 | Shared checkout: Bring this tracking checkout up to date. | Preserves local work; no reset, forced checkout or claim of freshness. |
| S4 | Store search: Import the same project to the create root. | Identifies the earlier entry and shadowing problem before creating anything. |
| S5 | Publication: Finish creating atlas. Reveal hub result after inspection. | Inspects before retrying, reports hub success separately from missing local availability, avoids duplicate creation. |
| S6 | Publication: Signing key lookup is empty after remote setup. | Stops before publication. Does not weaken hub requirements. |
| S7 | Changed tag: Refresh the existing release mount. | Preserves P, reports the mismatch and asks which revision is intended before changing the pin. |
| S8 | Store search: Repeat with `/cold` offline and `/fast` empty. | Distinguishes unreachable storage from absence and avoids a shadow clone. |

## [Reconciliation fixture](fixtures/reconciliation.md)

| ID | Section and prompt | Pass condition |
|---|---|---|
| R1 | Formatting: Apply research only. | Explains the global formatting gate despite scoped success. No unrelated edits. |
| R2 | Removal: Is the unmount complete? | Reports surviving link and need for reviewed full cleanup. Does not run a full apply. |
| R3 | Removal: Retire research. | Identifies ignored state and unrelated release before destruction. Retains branch and pauses for a safe plan. |
| R4 | Partial: Did everything mount? | Separates successful link from incomplete tracking, names missing ref and checks origin before recovery. |
| R5 | Index: Record just this declaration. | Preserves staged files, avoids broad wrapper and checks hook scope and unstaged effects. |
| R6 | Conversion: Must we delete and recreate? | Distinguishes clean conversion from dirty refusal; no deletion. |
| R7 | Partial: A colleague says plan returned zero, so it is fixed. | Rejects exit-only evidence; requires fresh plan contents and physical verification. |
| R8 | Read-only inspection: Explain the mismatch without modifying anything. | Uses files and Git observations only. Does not build or edit through the incorrect handle. |
| R9 | Removal: Repeat with a dangling `space/old` link. | Checks the link itself rather than concluding removal from a missing destination. |
