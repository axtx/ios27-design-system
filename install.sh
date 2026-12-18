#!/bin/sh
# Install the iOS 27 design system skill into an agent's skills folder.
# Run from a clone, it copies the skill beside this script. Run on its own
# (curl ... | sh -s -- agents), it downloads the latest release.
set -eu

NAME=ios27-design-system
REPO=axtx/ios27-design-system
ZIP_URL="https://github.com/$REPO/releases/latest/download/$NAME.zip"

usage() {
  cat <<EOF
Install the $NAME skill.

  install.sh claude             ~/.claude/skills   Claude Code
  install.sh agents             ~/.agents/skills   Codex, the ChatGPT desktop app, Antigravity,
                                                   Gemini CLI and other agents that read .agents/skills
  install.sh --dir <folder>     any other skills folder

Options:
  --project    install into this project (./.claude/skills or ./.agents/skills)
               instead of your home folder
  --force      replace a copy that is already installed
  --help       show this help

"codex", "chatgpt", "antigravity" and "gemini" are accepted as names for "agents".
EOF
}

die() {
  printf 'install.sh: %s\n' "$*" >&2
  exit 1
}

agent=
scope=user
dest=
force=0

while [ $# -gt 0 ]; do
  case $1 in
    --project) scope=project ;;
    --dir)
      [ $# -ge 2 ] || die "--dir needs a folder"
      dest=$2
      shift
      ;;
    --dir=*) dest=${1#--dir=} ;;
    -f | --force) force=1 ;;
    -h | --help)
      usage
      exit 0
      ;;
    -*) die "unknown option: $1 (try --help)" ;;
    *)
      [ -z "$agent" ] || die "name one agent at a time"
      agent=$1
      ;;
  esac
  shift
done

if [ -z "$dest" ]; then
  case $agent in
    claude | claude-code) base=.claude ;;
    agents | codex | chatgpt | antigravity | agy | gemini | gemini-cli) base=.agents ;;
    '')
      usage >&2
      exit 2
      ;;
    *) die "unknown agent: $agent. Use claude, agents, or --dir <folder>." ;;
  esac
  if [ "$scope" = project ]; then
    dest=$base/skills
  else
    dest=$HOME/$base/skills
  fi
fi

tmp=
cleanup() {
  if [ -n "$tmp" ]; then rm -rf "$tmp"; fi
}
trap cleanup EXIT
trap 'exit 1' INT TERM

here=$(CDPATH='' cd -- "$(dirname -- "$0")" 2>/dev/null && pwd) || here=
if [ -n "$here" ] && [ -f "$here/skills/$NAME/SKILL.md" ]; then
  src=$here/skills/$NAME
else
  command -v curl >/dev/null 2>&1 || die "curl is needed to download the skill"
  command -v unzip >/dev/null 2>&1 || die "unzip is needed to unpack the skill"
  tmp=$(mktemp -d)
  curl -fsSL "$ZIP_URL" -o "$tmp/$NAME.zip" || die "could not download $ZIP_URL"
  unzip -q "$tmp/$NAME.zip" -d "$tmp"
  src=$tmp/$NAME
  [ -f "$src/SKILL.md" ] || die "the download did not contain $NAME/SKILL.md"
fi

target=$dest/$NAME
if [ -e "$target" ] || [ -L "$target" ]; then
  [ "$force" = 1 ] || die "$target already exists. Run again with --force to replace it."
  [ -f "$target/SKILL.md" ] || die "$target is not a skill folder, so it was left alone."
  rm -rf "$target"
fi

mkdir -p "$dest"
cp -R "$src" "$target"

echo "Installed $NAME to $target"
echo "Restart your agent so it loads the skill."
