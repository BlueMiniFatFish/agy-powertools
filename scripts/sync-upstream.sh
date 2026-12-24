#!/usr/bin/env bash
set -euo pipefail

# Fetch upstream/main and merge the latest stable upstream release while keeping Codex metadata and layer intact.
TAG=""
CHECK_ONLY=0
MODE="merge"
BRANCH=""

for arg in "$@"; do
  case "$arg" in
    --check) CHECK_ONLY=1 ;;
    --rebase) MODE="rebase" ;;
    --tag=*) TAG="${arg#--tag=}" ;;
    v[0-9]*) TAG="$arg" ;;
    *) BRANCH="$arg" ;;
  esac
done

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ -z "$BRANCH" ]]; then
  BRANCH="$(git rev-parse --abbrev-ref HEAD)"
  [[ "$BRANCH" == "HEAD" ]] && BRANCH="main"
fi

if [[ "$CHECK_ONLY" -eq 0 && -n "$(git status --porcelain)" ]]; then
  echo "工作区存在未提交改动，请先 commit 或 stash 后再同步上游。" >&2
  exit 1
fi

if ! git remote get-url upstream >/dev/null 2>&1; then
  git remote add upstream https://github.com/WhiteBr1ck/agy-powertools.git
fi

echo "==> 获取 upstream 最新提交与标签..."
git fetch --no-tags upstream main
git fetch --no-tags --force upstream 'refs/tags/v*:refs/upstream-tags/v*'

if [[ "$CHECK_ONLY" -eq 1 ]]; then
  if [[ -n "$TAG" ]]; then
    node scripts/merge-upstream.mjs --check --tag "$TAG"
  else
    node scripts/merge-upstream.mjs --check
  fi
  exit 0
fi

git checkout "$BRANCH"
if [[ "$MODE" == "rebase" ]]; then
  git rebase upstream/main
  echo "==> rebase 完成，建议运行 npm test 验证测试套件。"
  exit 0
fi

if [[ -n "$TAG" ]]; then
  node scripts/merge-upstream.mjs --apply --tag "$TAG"
else
  node scripts/merge-upstream.mjs --apply
fi

echo "==> 合并与静态校验已完成，运行 npm test 与 node scripts/build-release.mjs 验证后即可提交。"
