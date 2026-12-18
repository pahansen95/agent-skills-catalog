# Synthetic workspace declarations

**Use when** running composition cases. Sections describe a fictional installation.

## Layout

```kdl
view "research" description="Parser research" {
  space {
    project "dev.peterhansen.io/notes"
    space "tools" {
      project "dev.peterhansen.io/parser" root="repository" {
        ref "trunk" at="parser/live" track=#true
      }
    }
    space "vendor" mirror-identity=#true {
      project "github.com/example/lexer" ref="v1"
      space "lab" {
        project "github.com/example/sim" ref="v3"
      }
    }
  }
}
```

The layout is materialized. Lexer v2 is a verified local pin. Keep existing
consumer paths stable. No publication or full apply has been authorized.

## Sharing

```kdl
view "build" description="Build infrastructure" {
  space {
    project "dev.peterhansen.io/parser" ref="trunk" root="repository" track=#true
    project "dev.peterhansen.io/notes"
  }
}
```

The default branch of notes is `trunk`.

## Lifecycle

The study declaration and worktree are gone, but `view/study` has 15 commits.
Research has a clean registered worktree, tip A, a Deno task naming research
and a Git admin directory named `research2`. Lab is free. No hub rename or
full reconciliation has been approved.

## Interrupted rename

The saved research tip is A. `view/lab` now points to A. Git still lists the
old `view/data/research` location under the new branch. No declaration has
moved. The destination directory now contains another user’s files.
