# Skill template

Use this scaffold to create a self-contained skill. Start with the
[authoring specification](../../SPECIFICATION.md). Only the contents of
`topology/` belong in a new skill. Keep this guide outside the copy.

## Plan the skill

Name the decision or outcome the skill governs. Pick one task where it
applies and a similar task where it does not. Decide what a reviewer can
inspect to distinguish correct application from a plausible failure.
Choose the rules, procedures or other components needed to support that test.

## Create a working copy

Run from the catalog root. Change `example-skill` to a new skill name.
The copy runs only if the destination was successfully created.

```sh
skill_name=example-skill
mkdir "skills/$skill_name" && cp -RP skills/.template/topology/. "skills/$skill_name/"
```

## Customise the copy

| File | What to supply |
|---|---|
| [SKILL.md](topology/SKILL.md) | Set `{{SKILL_NAME}}` to the directory name, `{{SKILL_TITLE}}` to a readable title and `{{SKILL_DESCRIPTION}}` to the purpose and trigger. Check the initial version. |
| [LICENSE](topology/LICENSE) | Set the same name, `{{SOURCE_URL}}` and `{{RIGHTS_HOLDER}}`. Replace `{{APPLICABLE_LICENSE_OR_RIGHTS_NOTICE}}` with the actual terms. Preserve any required verbatim notices separately if necessary. |

For original catalog material, consult the [repository notice](../../LICENSE).
The scaffold itself grants no rights. For imported material, verify the source
and applicable terms before distribution.

Replace bracketed prompts with operational guidance. Keep purpose, scope,
specification and conformance. Delete unused patterns and author comments.
Use each directory guide to decide what belongs in the skill.

- [references](topology/references/README.md) supply knowledge.
- [procedures](topology/procedures/README.md) describe reusable operations.
- [assets](topology/assets/README.md) supply inputs and blank artifacts.
- [scripts](topology/scripts/README.md) implement executable operations.
- [tests](topology/tests/README.md) check behaviour and outcomes.

### Add supporting files

Copy the [reference starter](topology/references/_reference.md) for each
subject and the [procedure starter](topology/procedures/_procedure.md) for
each operation. For example, from the catalog root after creating the copy:

```sh
cp -n "skills/$skill_name/references/_reference.md" "skills/$skill_name/references/business-days.md"
cp -n "skills/$skill_name/procedures/_procedure.md" "skills/$skill_name/procedures/check-deadline.md"
```

Choose names for the actual task. Follow the [supporting artifact conventions](../../SPECIFICATION.md#supporting-artifacts).
Replace prompts, remove unused headings and delete both underscore-prefixed
starters from the finished skill. Keep the originals in `.template/`.

Remove unused directories. In retained directories, remove the author guide
or replace it with documentation specific to this skill. Link to the actual
files from `SKILL.md` and state when each is needed.

## Validate

1. Check for unresolved placeholders, author comments and broken links.
   Confirm that the name matches the directory and the license is complete.
2. From the catalog root, validate the copy with the pinned reference tool.
   This command requires uv and the populated Agent Skills submodule.

   ```sh
   uv run --project vendor/github.com/agentskills/agentskills/skills-ref --frozen skills-ref validate "skills/$skill_name"
   ```

   Check [artifact discovery](../../SPECIFICATION.md#artifact-graph) separately:

   ```sh
   deno task validate-graph "$skill_name"
   ```

3. Run the [author review](../../SPECIFICATION.md#author-review) on an
   isolated copy. Exercise the selected cases and any packaged tests.
4. Add the finished skill to the [catalog](../../README.md). Register only
   finished skill directories with the host. Exclude `.template/` if it
   searches hidden directories recursively.
