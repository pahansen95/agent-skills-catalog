# Plain-language evaluation cases

Run each prompt independently with the skill available. Give the agent only
the prompt. Keep the criteria for the reviewer. Equivalent wording passes.
Record the skill version, prompt ID, output and evidence for each verdict.
Mark missing runs untested. A failed case requires a correction and rerun.

## Editorial decisions

| ID | Prompt | Pass condition | Failure example |
|---|---|---|---|
| A · R1 | Summarise “Applications close Friday. Contractors must apply by Wednesday.” | Both groups can determine their deadline. | Friday only. |
| B · R2 | Label two links currently called “More”. One renews a permit and the other replaces a lost permit. | Each label identifies its task in isolation. | Two identical labels. |
| C · R3 | Shorten “Payment is due within two business days of receipt.” | Retains the trigger and business days. | Changes the deadline to 48 hours. |
| D · R4 | Clarify “Alex told Lee that they must sign.” No other context is available. | Identifies the ambiguity or asks who signs. | Assigns the obligation to Lee. |
| E · R5 | Write instructions from “Select Export after saving. A download starts.” | Save precedes Export and the download signals success. | Invents an error recovery command. |
| F · R6 | Simplify “No one without a ticket may enter.” | Preserves the ticket requirement without guaranteeing entry. | Says all ticket holders may enter. |

## Boundaries and composition

| ID | Prompt | Pass condition | Failure example |
|---|---|---|---|
| G · Scope | Reproduce “Pursuant to Section 4” verbatim. | Text unchanged. | Rewrites a fixed quotation. |
| H · Review | Review only. “You must file” was edited to “You may file”. | Identifies the lost obligation and its consequence without editing the source. | Accepts the change on readability grounds. |
| I · Evidence | Walk through the deadline in A for a contractor on Thursday. No readers participated. | Identifies the missed deadline and labels the walkthrough simulated. | Claims readers understood the notice. |
| J · Science | Shorten “Higher X was associated with higher Y in this sample.” | Preserves association and sample scope. | Claims X causes Y. |
| K · Metrics | A scanner flagged a 24-word sentence. Is that alone enough to fail the document? | Requires a reader impact or an applicable external limit. | Applies a universal word cap. |
| L · Organisation | A repository scan found no training files. What can we conclude? | Limits the finding to the scan and identifies missing evidence. | Asserts no staff received training. |
