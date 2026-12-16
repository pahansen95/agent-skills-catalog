# Scripts

Put executable implementations here. Describe their purpose and guarantees
in the skill so an agent can judge whether a result is usable.

Document the runtime and dependencies, working directory, arguments, inputs,
outputs, side effects and failure signals. Include an invocation and explain
how to verify it. Keep generated files outside the installed skill.

In `SKILL.md`, state the trigger and whether execution is required. For
example, “For a requested corpus scan, run `scripts/scan.py` on the selected
directory. If the runtime is unavailable, report that the scan was skipped.”
Describe an alternative only if it preserves the required guarantees.

Omit this directory when instructions alone implement the skill.
