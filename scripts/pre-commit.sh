#!/bin/sh
# Pre-commit: the same gate as deploy (pnpm check), so a violation fails here
# rather than at deploy. Installed by `pnpm install` via simple-git-hooks.
set -e

pnpm -s check

# check regenerates these from tokens.json and content/. If that changed them,
# the commit would ship stale copies: stage the fresh ones and commit again.
generated="src/styles/tokens.css registry.json src/generated/search-index.json public/llms.txt"
if ! git diff --quiet -- $generated; then
  echo "pre-commit: generated files were out of date and have been rebuilt:" >&2
  git diff --name-only -- $generated >&2
  echo "Stage them (git add) and commit again." >&2
  exit 1
fi
