# Procedures

Use a separate file for an operation that can be applied independently or
reused in several workflows. Leave short, unconditional steps in `SKILL.md`.

Name the file for the action. Define the trigger, prerequisites and inputs.
Order the steps, give decision criteria at each branch, and explain how to
stop, retry or recover. End with the result, the verification method and
what the caller receives. Link to scripts or assets the operation uses.

In `SKILL.md`, specify when to follow the procedure and when to skip it.
For example, “For a requested formal review, follow
`procedures/evaluate-communication.md` and return the findings.”

Omit this directory if no operation needs a separate description.
