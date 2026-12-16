# Agent Skills Catalog

A flat registry of behavioral specifications. Each skill is self-contained in
`skills/<name>/`, with `SKILL.md` as its entry point and any code, references,
or templates it needs beside it.

I don't like the name `skill` — it anthropomorphizes a cluster of computers
running linear algebra algorithms. This project is my collection of workflows
automated via an agent: a software harness around an LLM — a high-dimensional
pattern matching machine built to guess the next most probable token.

These are procedural instructions that program an agent's behavior;
equivalently, a behavioral spec.

```
skills/
├── coro-develop/
├── epistemic/
├── iterative-docs/
├── plain-language/
├── playwright-service/
├── rca-conduct/
└── salience/
```

| Skill | Purpose |
|---|---|
| [`coro-develop`](skills/coro-develop/SKILL.md) | Orchestrate a stateful, resumable worker session. |
| [`epistemic`](skills/epistemic/SKILL.md) | Trace factual claims to examined sources or identify unsupported assertions and evidence gaps. |
| [`iterative-docs`](skills/iterative-docs/SKILL.md) | Draft and review one unit at a time, then check the assembled document for consistency. |
| [`plain-language`](skills/plain-language/SKILL.md) | Write, revise and evaluate communication using open plain-language guidance and reader tasks. |
| [`playwright-service`](skills/playwright-service/SKILL.md) | Use the shared Playwright browser automation service. |
| [`rca-conduct`](skills/rca-conduct/SKILL.md) | Investigate a reproducible defect on request, verify causal links and report the limits of controlled validation. |
| [`salience`](skills/salience/SKILL.md) | Shape natural-language communication to the reader's capacity. |

This repository is a registry, not an installer. Make a skill directory
available through the skill mechanism used by your agent host; no automatic
discovery of `.agent/skill` directories is provided here.

`coro-develop` requires Deno 2.9.6 or newer and the `claude` CLI at runtime;
its launcher uses the skill-local Deno configuration and preserves the caller's
working directory.

`rca-conduct` works independently. It can use `epistemic` for source checks,
`iterative-docs` for the trace and `plain-language` for reporting. An explicitly
authorised reader may use `coro-develop` for a bounded phase.

## Author a skill

A skill packages knowledge an agent can apply to a task. It can constrain a
decision, supply a procedure, coordinate a workflow, or combine these roles.
For example, `plain-language` constrains the prose that `iterative-docs` produces.

Read the [authoring specification](SPECIFICATION.md), then follow the
[scaffold guide](skills/.template/README.md) to create a skill from
`skills/.template/topology/`. The hidden `.template/` directory is authoring
material. Exclude it from recursive skill discovery.

## The `vendor/` tree

Holds the pinned skills specification used to evaluate catalog compatibility:

| Submodule | Purpose |
|---|---|
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | Skills specification |

Related upstream collections are available from
[Anthropic](https://github.com/anthropics/skills) and
[OpenAI](https://github.com/openai/skills). They are references, not vendored
dependencies of this catalog.
