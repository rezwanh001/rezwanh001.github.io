#!/usr/bin/env bash
#
# Unattended portfolio update, run from the lab server's crontab:
#   Google Scholar citations   _data/scholar.yml, _data/scholar_citations.yml
#   GitHub stars and followers _data/repositories.yml
#   The Brain Prism videos     _data/brainprism.json
#   The paid domain            moves the site to rezwanh001.github.io if it is not renewed
# Anything that changed is committed and pushed to master, which redeploys the site.
#
# It works in its own clone, never in the folder you edit, and only ever commits the
# files listed above (and CNAME and _config.yml when it leaves the domain). GitHub's runners cannot do this: Google Scholar blocks them.
#
#   scripts/auto_update.sh             update and publish
#   scripts/auto_update.sh --dry-run   fetch and show the changes, publish nothing
#
set -euo pipefail

ACCOUNT=rezwanh001
REPO=https://github.com/$ACCOUNT/$ACCOUNT.github.io.git
HOME_DIR=${SITE_SYNC_DIR:-$HOME/.local/share/rezwan-site-sync}
PYTHON=${PYTHON:-$HOME/miniconda/bin/python3}
FILES=(_data/scholar.yml _data/scholar_citations.yml _data/repositories.yml _data/brainprism.json)
export PYTHONDONTWRITEBYTECODE=1
export PATH=$HOME/miniconda/bin:/usr/local/bin:/usr/bin:/bin:$HOME/.local/bin

DRY_RUN=
[[ ${1:-} == --dry-run ]] && DRY_RUN=1

mkdir -p "$HOME_DIR"
exec 9>"$HOME_DIR/lock"
flock -n 9 || { echo "Another update is running."; exit 0; }
echo "== $(date '+%F %T')"

# If the update itself breaks, say so on the phone instead of failing silently.
failed() {
  echo "! update failed on line $1"
  [[ $DRY_RUN ]] || (cd "$HOME_DIR/site/scripts" && "$PYTHON" -B -c 'from scholar_monitor import ntfy
ntfy("Portfolio update failed", "See ~/site_update.log on the lab server.", tags="warning")') || true
}
trap 'failed $LINENO' ERR

[[ -d $HOME_DIR/site/.git ]] || git clone --quiet --depth 1 --single-branch --branch master "$REPO" "$HOME_DIR/site"
cd "$HOME_DIR/site"
git fetch --quiet --depth 1 origin master
git reset --quiet --hard origin/master

# Each source fails on its own: one that is blocked today must not hold back the others.
TOKEN=$(gh auth token --user "$ACCOUNT")
# If the paid domain is not renewed, move the site to the GitHub address (see check_domain.py).
GH_TOKEN=$TOKEN "$PYTHON" scripts/check_domain.py ${DRY_RUN:+--dry-run} || echo "! domain check failed"
[[ $DRY_RUN ]] || "$PYTHON" scripts/scholar_monitor.py || echo "! Scholar monitor failed"
"$PYTHON" scripts/fetch_citations.py || { echo "! citations failed"; git checkout --quiet -- _data/scholar.yml _data/scholar_citations.yml; }
GITHUB_TOKEN=$TOKEN "$PYTHON" scripts/fetch_github.py || { echo "! GitHub failed"; git checkout --quiet -- _data/repositories.yml; }
"$PYTHON" scripts/fetch_brainprism.py || { echo "! YouTube failed"; git checkout --quiet -- _data/brainprism.json; }

# A half-written file would break the site build.
"$PYTHON" - "${FILES[@]}" <<'PY'
import json, sys, yaml
for path in sys.argv[1:]:
    with open(path) as f:
        assert (json.load if path.endswith(".json") else yaml.safe_load)(f), path
PY

if git diff --quiet -- "${FILES[@]}"; then
  echo "Nothing changed."
  exit 0
fi
git --no-pager diff --stat -- "${FILES[@]}"
[[ $DRY_RUN ]] && { echo "Dry run: nothing published."; exit 0; }

LOGIN=$(GH_TOKEN=$TOKEN gh api user --jq .login)
[[ $LOGIN == "$ACCOUNT" ]] || { echo "! token belongs to $LOGIN, not $ACCOUNT"; exit 1; }
TOTAL=$(sed -n '/^citations:/,/all:/s/.*all: *//p' _data/scholar.yml | tr -d "'")
git add -- "${FILES[@]}"
git commit --quiet -m "Auto-update: citations ($TOTAL), repositories and videos"
export TOKEN ACCOUNT
git -c credential.helper= \
  -c credential.https://github.com.helper='!f() { test "$1" = get && printf "username=%s\npassword=%s\n" "$ACCOUNT" "$TOKEN"; }; f' \
  push --quiet origin HEAD:master
echo "Published $(git rev-parse --short HEAD)."
