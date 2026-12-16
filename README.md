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
├── iso-24495/
├── playwright-service/
├── rca-conduct/
└── salience/
```

| Skill | Purpose |
|---|---|
| [`coro-develop`](skills/coro-develop/SKILL.md) | Orchestrate a stateful, resumable worker session. |
| [`epistemic`](skills/epistemic/SKILL.md) | Make factual claims traceable to their support. |
| [`iterative-docs`](skills/iterative-docs/SKILL.md) | Write long documents incrementally with a structure-first approach. |
| [`iso-24495`](skills/iso-24495/SKILL.md) | Write reader-centred plain-language communication, with routed guidance for legal, science, document-design, and organisational-practice work. |
| [`playwright-service`](skills/playwright-service/SKILL.md) | Use the shared Playwright browser automation service. |
| [`rca-conduct`](skills/rca-conduct/SKILL.md) | Conduct a cited, control-validated root-cause analysis. |
| [`salience`](skills/salience/SKILL.md) | Shape natural-language communication to the reader's capacity. |

This repository is a registry, not an installer. Make a skill directory
available through the skill mechanism used by your agent host; no automatic
discovery of `.agent/skill` directories is provided here.

`coro-develop` requires Deno 2.9.6 or newer and the `claude` CLI at runtime;
its launcher uses the skill-local Deno configuration and preserves the caller's
working directory. `rca-conduct` requires `iterative-docs` and `coro-develop`
to be available in the same session. Coroutine phase briefs specify any required communication or drafting skills.

## Author a skill

A skill packages knowledge an agent can apply to a task. It can constrain a
decision, supply a procedure, coordinate a workflow, or combine these roles.
For example, `iso-24495` constrains the prose that `iterative-docs` produces.

Read the [authoring specification](SPECIFICATION.md). Copy the
[template](_Template/SKILL.md) into a new directory under `skills/`.
Use the same name for the directory and the frontmatter.

```sh
mkdir skills/example-skill && cp _Template/SKILL.md skills/example-skill/
```

Replace the prompts, remove unused sections and author comments, and run the
[author review](SPECIFICATION.md#author-review). The repository's
[notice](LICENSE) applies to original catalog material. Preserve any separate
rights notices when importing material.

## The `vendor/` tree

Holds the pinned skills specification used to evaluate catalog compatibility:

| Submodule | Purpose |
|---|---|
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | Skills specification |

Related upstream collections are available from
[Anthropic](https://github.com/anthropics/skills) and
[OpenAI](https://github.com/openai/skills). They are references, not vendored
dependencies of this catalog.
