# Establish observations

**Use when** a scoped investigation starts or a new run changes the observation record.

**Result** — A comparison of failing and non-failing conditions with locatable evidence.

## Inputs and boundaries

Use supplied records and authorised reproductions. Record what actually ran, including known workarounds. Intent to run a test is not an observation.

## Steps

### 1. Capture the symptom

Retain exact messages, exit codes, timestamps, sequence markers, input and run identity. Preserve raw output directly or by stable link.

### 2. Compare conditions

Record environment, versions, configuration and path for each failing and non-failing case in the trace. Identify what changed between runs. Mark unknowns explicitly.

### 3. Separate observations from interpretations

List the discriminating differences and missing records. Put suspected explanations in the hypothesis field. Decide whether any architectural gap prevents a meaningful prediction.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| No comparison available | Record the missing contrast. Do not infer a working case. | Continue with the limitation if the symptom remains reproducible. |
| Conflicting accounts | Keep separate run IDs and verify the conditions. | A specific failure can be identified. |

## Result and verification

Check that another reviewer can identify the symptom and distinguish observed absence from an untested condition. Leave unsupported explanations outside the observation table.
