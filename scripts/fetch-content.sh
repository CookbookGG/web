set -eu

. "$(dirname "$0")/content-env.sh"

DEFAULT_DIR=".content"
CONTENT_REPO="${CONTENT_REPO:-github.com/CookbookGG/content.git}"
READ_ONLY_HINT="Using read-only .content. To edit content, clone CookbookGG/content to ~/content and run CONTENT_DIR=~/content pnpm dev (or set it in .env.local)."

require_custom_dir() {
  if [ ! -d "$1" ]; then
    echo "CONTENT_DIR $1 does not exist. Clone it first: git clone git@github.com:CookbookGG/content.git $1" >&2
    exit 1
  fi
}

repo_url() {
  case "$CONTENT_REPO" in
    file://* | /* ) printf '%s\n' "$CONTENT_REPO" ;;
    *) printf 'https://%s%s\n' "${CONTENT_TOKEN:+x-access-token:${CONTENT_TOKEN}@}" "$CONTENT_REPO" ;;
  esac
}

clone_content() {
  rm -rf "$DEFAULT_DIR"
  git clone --depth 1 --branch "${CONTENT_REF:-posts/fox-jc-shine-offstage}" "$(repo_url)" "$DEFAULT_DIR"
  find "$DEFAULT_DIR" -type f -exec chmod a-w {} +
}

dir=$(resolve_content_dir)

if [ "$dir" != "$DEFAULT_DIR" ]; then
  require_custom_dir "$dir"
  exit 0
fi

if [ "${1:-}" = "--if-missing" ]; then
  [ -d "$DEFAULT_DIR" ] || clone_content
  echo "$READ_ONLY_HINT"
else
  clone_content
fi
