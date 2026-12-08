set -eu

. "$(dirname "$0")/content-env.sh"

pnpm exec content-tools validate "$(resolve_content_dir)"
