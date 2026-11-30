#!/usr/bin/env bash
# Install skills from the exact, evidence-backed DSH guide snapshot.
#
# Layout: <repo>/<dsh-version>/<skill>/SKILL.md. The filesystem provider discovers
# <root>/<name>/SKILL.md one level deep; this script selects one version snapshot.
# No nearest-version or highest-version fallback is safe across DSH contract changes.
#
# Usage: bash scripts/install.sh [--version <exact-dsh-version>] [--dry-run]
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dsh_home="${DSH_HOME:-$HOME/.dsh}"
target_root="$dsh_home/skills"
resolver="$repo_root/scripts/resolve-version.mjs"

version=""
dry_run=""
while [ $# -gt 0 ]; do
  case "$1" in
    --version) version="${2:?--version needs a value}"; shift 2 ;;
    --dry-run) dry_run="1"; shift ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done

if [ ! -f "$resolver" ]; then
  echo "missing version resolver: $resolver" >&2
  exit 1
fi
resolver_args=(--repo-root "$repo_root")
if [ -n "$version" ]; then resolver_args+=(--version "$version"); fi
version="$(node "$resolver" "${resolver_args[@]}" --print version)"
selected="$(node "$resolver" --repo-root "$repo_root" --version "$version" --print path)"
status="$(node "$resolver" --repo-root "$repo_root" --version "$version" --print status)"
if [ "$status" = "static-analysis" ]; then
  echo "note: $version is static analysis (not verified on a running runtime); see $(basename "$selected")/STATUS.md" >&2
fi

case "$target_root" in
  */skills) ;;
  *) echo "refusing to write outside a skills root: $target_root" >&2; exit 1 ;;
esac

found=0
for dir in "$selected"/*/; do
  [ -f "${dir}SKILL.md" ] || continue
  name="$(basename "$dir")"
  case "$name" in
    *[!a-z0-9-]*|'') echo "skip unexpected skill directory name: $name" >&2; continue ;;
  esac
  found=$((found + 1))
  if [ -n "$dry_run" ]; then
    echo "  [$version] $name -> $target_root/$name"
    continue
  fi
  rm -rf "${target_root:?}/${name:?}"
  mkdir -p "$target_root/$name"
  cp -R "$dir." "$target_root/$name/"
  echo "installed [$version] $name -> $target_root/$name"
done

if [ "$found" -eq 0 ]; then
  echo "no skills found in $selected" >&2
  exit 1
fi
[ -n "$dry_run" ] || echo "$found skill(s) from $version installed."
