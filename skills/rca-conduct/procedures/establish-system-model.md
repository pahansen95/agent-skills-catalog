# Establish the system model

**Use when** an architectural gap makes the next prediction unintelligible. Skip if the handoff is already understood.

**Result** — A short model of the relevant components, interfaces and assumptions.

## Inputs and boundaries

Use recorded observations and known architecture. Distinguish background reading from evidence about the disputed path. Preserve a record of material already seen.

## Steps

### 1. Name the gap

Write the smallest question blocking a prediction. Identify the state, responsibility or interface that needs explanation.

### 2. Map the relationship

Work from the lowest relevant abstraction to the symptom. Identify which component supplies the state, what receives it and which requirement applies. Label assumptions and cite background material.

### 3. Check readiness

Describe a possible transition and a different result that would challenge it. Stop expanding the model when this is possible.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| Answer requires reading the disputed implementation | Frame the unknown as a phase question. | Record the prediction before inspecting that material. |
| Background already exposed the result | Record that prior knowledge. | A fresh discriminating check is available. |

## Result and verification

Append the minimum primer to the trace. Identify remaining uncertainties. A reviewer should be able to interpret the next prediction without treating an assumption as observed behaviour.
