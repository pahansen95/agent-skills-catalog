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
├── dev-views/
├── epistemic/
├── iterative-docs/
├── plain-language/
├── playwright-service/
└── rca-conduct/
```

| Skill | Purpose |
|---|---|
| [`dev-views`](skills/dev-views/SKILL.md) | Create, rename and retire Views workspaces, manage mounts, vendor sources, bootstrap Dev Forge projects and diagnose drift. |
| [`epistemic`](skills/epistemic/SKILL.md) | Trace factual claims to examined sources or identify unsupported assertions and evidence gaps. |
| [`iterative-docs`](skills/iterative-docs/SKILL.md) | Draft and review one unit at a time, then check the assembled document for consistency. |
| [`plain-language`](skills/plain-language/SKILL.md) | Write, revise and evaluate communication using open plain-language guidance and reader tasks. |
| [`playwright-service`](skills/playwright-service/SKILL.md) | Automate browser tasks and test user journeys, visual design, responsiveness and accessibility through the shared Playwright service. |
| [`rca-conduct`](skills/rca-conduct/SKILL.md) | Investigate a reproducible defect on request, verify causal links and report the limits of controlled validation. |

This repository is a registry, not an installer. Make a skill directory
available through the skill mechanism used by your agent host; no automatic
discovery of `.agent/skill` directories is provided here.

`rca-conduct` works independently. It can use `epistemic` for source checks,
`iterative-docs` for the trace and `plain-language` for reporting.

## Author a skill

A skill packages knowledge an agent can apply to a task. It can constrain a
decision, supply a procedure, coordinate a workflow, or combine these roles.
For example, `plain-language` constrains the prose that `iterative-docs` produces.

Read the [authoring specification](SPECIFICATION.md), then follow the
[scaffold guide](skills/.template/README.md) to create a skill from
`skills/.template/topology/`. The hidden `.template/` directory is authoring
material. Exclude it from recursive skill discovery.

## Check artifact discovery

With Deno 2, check all packages, one package or the machine-readable graph:

```sh
deno task validate-graph
deno task validate-graph dev-views
deno task validate-graph --json
```

The [graph rules](SPECIFICATION.md#artifact-graph) distinguish runtime routes
from test coverage. Run `deno task test-graph` to test the validator.

## The `vendor/` tree

Holds the pinned skills specification used to evaluate catalog compatibility:

| Submodule | Purpose |
|---|---|
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | Skills specification |

Related upstream collections are available from
[Anthropic](https://github.com/anthropics/skills) and
[OpenAI](https://github.com/openai/skills). They are references, not vendored
dependencies of this catalog.
