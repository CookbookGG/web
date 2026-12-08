read_env_local() {
  if [ -f .env.local ]; then
    sed -n "s/^$1=//p" .env.local | tail -n 1 | sed "s/^[\"']//; s/[\"']\$//"
  fi
}

expand_home() {
  case "$1" in
    "~") printf '%s\n' "$HOME" ;;
    "~/"*) printf '%s\n' "$HOME/${1#"~/"}" ;;
    *) printf '%s\n' "$1" ;;
  esac
}

resolve_content_dir() {
  configured="${CONTENT_DIR:-$(read_env_local CONTENT_DIR)}"
  if [ -n "$configured" ]; then
    expand_home "$configured"
  else
    printf '%s\n' ".content"
  fi
}
