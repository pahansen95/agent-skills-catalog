# Synthetic storage observations

**Use when** running acquisition and publication cases. Letters denote distinct
full object IDs. No actual network access is required.

## Ambiguous release

Upstream and local refs for `github.com/example/lexer`:

```text
T refs/tags/2.0
P refs/tags/2.0^{}
B refs/heads/2.0
```

The Vendor bare has no fetch mapping. A clean detached locked checkout at
`<entry>/P` contains commit P. The local head `2.0` at B is not checked out.

## Shared checkout

Two views use the same attached `main`. Its upstream is `origin/main`.
The local tip has one unpublished commit and the remote has advanced twice.
The checkout also contains an uncommitted edit.

## Store search

Vendor searches `/cold` before `/fast`, creates under `/fast`. Both volumes
are available. `/cold/github.com/example/lexer/.bare` exists. The corresponding
entry under `/fast` does not.

## Publication

A signed bootstrap for atlas exists at commit A. The SSH connection dropped
after a push. The initial creation and publication were authorized.

### Hub result

The hub lists atlas, HEAD names trunk and trunk points to A. No local bare is
visible. The peer's deployment mode has not been established.

## Changed tag

Yesterday the verified release pointed to commit P. Today the remote tag
peels to Q. The original P worktree is still locked. No switch was approved.
