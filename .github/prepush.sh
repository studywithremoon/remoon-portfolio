#!/bin/bash
# Run before every push: layout/copy protection + CSP hash sync.
# Usage: bash .github/prepush.sh   (also installed as .git/hooks/pre-push)
set -e
cd "$(dirname "$0")/.."
echo "== protect_guard"; python3 .github/protect_guard.py check .
echo "== copy_guard";    python3 .github/copy_guard.py
echo "== cspgen";        python3 .github/cspgen.py check .
echo "all pre-push checks passed"
