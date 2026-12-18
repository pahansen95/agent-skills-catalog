# Design a test plan

**Use when** the user requests planned coverage, a matrix or repeatable QA. Skip for a single routine action.

**Result** — A bounded set of checks, controls and explicit exclusions.

## Inputs and boundaries

Identify the build, intended users, critical journeys, required platforms, acceptance criteria, data and authority to change state.

## Steps

### 1. Define the question

Name the observable effect and an independent source for each expectation.
Prioritize irreversible actions, data loss, blocked goals and known regressions.

### 2. Select discriminating cases

Use [test design](../references/test-design.md) to pair the main path with
relevant exceptions and recovery. Add only meaningful combinations beyond
those explicitly requested. Define a clean start, allowed side effects,
cleanup owner, evidence and stopping condition per case.

### 3. Record the plan

Use the [plan](../assets/test-plan.md) for a handoff. Map every requested
condition to a case or explicit gap. Identify mocks and unverified assumptions.
Stop before execution when asked for a plan only.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Missing oracle | Frame an exploratory question instead of assuming a pass criterion. | A source is supplied or exploration is in scope. |
| Production write required | Propose disposable data or stop at the safe boundary. | Approved environment and authority exist. |

## Result and verification

Check coverage against the brief and identify what wrong behavior each case would detect. Return the plan and constraints without reporting planned cases as run.
