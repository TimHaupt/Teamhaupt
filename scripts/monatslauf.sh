#!/bin/bash
# Monatslauf fuer das Dashboard „Website-Puls“: Messung der Live-Seite und
# Besucherzahlen des Vormonats in einem Aufruf, damit der geplante Lauf mit
# einer einzigen Freigabe (in .claude/settings.local.json) auskommt.
#
#   bash scripts/monatslauf.sh            # schreibt nach .monatslauf/
#   bash scripts/monatslauf.sh 2026-10    # bestimmter Monat fuer Vercel

cd "$(dirname "$0")/.." || exit 1
. "$HOME/.nvm/nvm.sh" >/dev/null && nvm use 22 >/dev/null || exit 1

mkdir -p .monatslauf
node scripts/site-check.mjs --json > .monatslauf/site-check.json
echo "site-check: exit $?"
node scripts/vercel-stats.mjs --json "$@" > .monatslauf/vercel-stats.json
echo "vercel-stats: exit $?"
