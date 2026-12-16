# Assets

Store files the agent consumes, fills in or copies, such as a blank report,
a schema or an example input. Keep explanations in `references/` and test-only
data in `tests/fixtures/`.

Give each artifact a descriptive name. Document required fields, valid
values, how to represent missing data and where to write the result.
Preserve the original so a subsequent run starts with a clean copy.

Link from `SKILL.md` when the artifact is selected. For example,
“Before recording a formal review, copy `assets/report.md` to the agreed
output directory and complete one row per finding.”

Omit this directory when the skill needs no reusable input or output form.
