# Declaration grammar and placement

**Use when** translating a proposed layout to KDL or explaining a resolved path.

## Scope

Use KDL 2. Match the filename stem and view name. Include exactly one unnamed
root `space {}` even when empty. Put projects inside it or its named descendants.

## Concepts

Named spaces nest recursively; join their segments in order. Mirroring applies
only to direct entries and overrides `at=`. Use a plain group for custom names.
When converting sugar to children, preserve the existing path explicitly or
move out of a mirrored group. Slashes in refs can create nested paths.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| No ref or project `ref="v1"` | Use project `at` or the identity leaf in a plain space. | In a mirror expect the full identity, without a ref suffix. |
| Child `ref "v1"`, even if it is the only child | Use child `at` or the ref name in a plain space. | In a mirror expect the full identity plus `/v1`. |
| Nested named space | Append its name to the enclosing prefix. | Determine mirror mode at the immediate parent, not a grandparent. |

## Constraints

- Keep identity free of `@`. A ref may contain `@` or `/`. Use verified Git
  names, not revision expressions or path traversal. Keep mount paths relative,
  nonempty and inside the space. Reject duplicate, case-aliasing or ancestor
  paths, including a new path that would traverse another project's link.
- Use either `ref=` or children, never both. `root` and `shape` belong to the
  project. With children put `at` and `track` on each ref. Use KDL booleans:
  `#true` tracks; `#false` or omission requests a pin on an explicit ref.
  Do not put tracking on a ref-less entry.
- Check [shared policy](storage-and-identity.md) before relying on a local
  default. Warnings are not permission to accept a different placement.

## Examples

```kdl
view "research" description="Compare parsers" {
  space {
    project "dev.peterhansen.io/notes"
    space "tools" {
      project "dev.peterhansen.io/parser" root="repository" shape="bare-worktrees" {
        ref "trunk" at="parser/live" track=#true
        ref "archive/v1" at="parser/baseline" track=#false
      }
    }
    space "vendor" mirror-identity=#true {
      project "github.com/example/lexer" ref="v2.1.0"
    }
  }
}
```

Paths below `space/` are `notes`, `tools/parser/live`, `tools/parser/baseline`
and `vendor/github.com/example/lexer`. The last has **no** tag suffix.

## Sources

Views v3: `tool.v3/crates/config/src/view.rs`, especially `resolve_at` and the
nested-space and mirror tests. These override older one-level examples.
