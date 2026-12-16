# Decompose the causal chain

**Use when** the observed path is ready to investigate or a verified finding changes its boundaries.

**Result** — An ordered phase index showing entry conditions, actions and exit states.

## Inputs and boundaries

Use recorded observations, pinned source identities and the [causal model](../references/causal-model.md). Mark any unobserved transition as provisional.

## Steps

### 1. Identify handoffs

Start with the earliest relevant event and end at the symptom. Split where ownership, state or execution context changes, including error handling. Name the actions independently of repository boundaries.

### 2. Index phases

Assign stable IDs and record boundaries, dependencies, applicability and status. Mark the initial suspect and why it merits attention. Earlier phases still constrain the suspected transition.

### 3. Adjust granularity

Use one phase for an atomic lookup. Merge tightly coupled steps or split a phase when a new handoff matters. Map former IDs to replacements and retain earlier records.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| Entry state unknown | Record a question against the producing phase. | A bounded prediction or prerequisite check is possible. |
| A newly discovered path changes scope | Apply the [refutation and direction procedure](handle-refutation.md). | The next action is covered. |

## Result and verification

Check that each exit connects to the following entry or has an explicit unresolved question. Exclude comparison implementations from the runtime sequence. Select the first unresolved phase in dependency order.
