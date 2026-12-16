# Qualify an investigation

**Use when** the investigator explicitly requests RCA. A report of a bug alone does not activate the workflow.

**Result** — A scoped investigation, a request for missing information or a route to other work.

## Inputs and boundaries

Use the reported symptom, prior attempts, suspected cause and existing scope decisions. Do not begin a new source read during qualification.

## Steps

### 1. Separate the question from the proposed answer

Identify the exact symptom and conditions for reproduction. Attribute the entering hypothesis and any proposed intervention. State what the investigation must explain.

### 2. Classify the work

For a known mechanism and known remedy, return the implementation task. For a known mechanism without a remedy, return the engineering question. Proceed only for an unknown mechanism with a specific reproducible symptom.

### 3. Open the record

Use the user’s chosen location, then a project convention. If neither is more specific and `.cache/rca/` already exists, use `.cache/rca/<topic>/trace.md`. Otherwise ask where to keep it. Resume an existing record without overwriting it. For new work, initialise the [trace](../assets/investigation-trace.md) with the question, authority and exclusions.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| Reproduction conditions missing | Request the minimum concrete failing case. | A failing case is identifiable. |
| Location or scope unresolved | Preserve the proposed framing and pause. | The investigator supplies the missing decision. |

## Result and verification

Confirm the trace distinguishes the symptom from any proposed cause. Reuse existing permission within its scope. Do not change project policy to establish a trace location.
