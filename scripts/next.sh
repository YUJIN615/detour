#!/bin/sh
set -e

if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 24 ? 1 : 0)'; then
  nvm_script="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
  if [ ! -s "$nvm_script" ]; then
    echo "DETOUR requires Node.js 24 or newer. Please install Node.js 24." >&2
    exit 1
  fi
  . "$nvm_script" --no-use
  nvm use --silent
fi

# Turbopack resolves the Node executable for PostCSS workers through PATH.
node_bin=$(node -p 'require("node:path").dirname(process.execPath)')
export PATH="$node_bin:$PATH"
exec node node_modules/next/dist/bin/next "$@"
