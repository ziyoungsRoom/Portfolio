#!/usr/bin/env bash
# Generic Node-aware command runner under WSL. Sources nvm explicitly so any
# npm-installed bin (vercel, npx, etc.) becomes invocable from pwsh.
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"

cd /home/jiyoung/projects/portfolio
"$@"
