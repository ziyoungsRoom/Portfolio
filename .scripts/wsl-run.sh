#!/usr/bin/env bash
# Forwards arbitrary `npm` arguments to the WSL Node toolchain.
# Sourcing nvm explicitly avoids pwsh<->wsl quoting hazards that corrupt
# $NVM_DIR when commands are passed inline via `wsl bash -c`.
#
# Usage from PowerShell:
#   wsl -d Ubuntu -- bash /home/jiyoung/projects/portfolio/.scripts/wsl-run.sh run build
#   wsl -d Ubuntu -- bash /home/jiyoung/projects/portfolio/.scripts/wsl-run.sh install
#   wsl -d Ubuntu -- bash /home/jiyoung/projects/portfolio/.scripts/wsl-run.sh run dev
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"

cd /home/jiyoung/projects/portfolio
npm "$@"
