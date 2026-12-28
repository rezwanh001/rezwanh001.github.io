#!/bin/bash
# Serve the site from https://rezwanh001.github.io only, without the paid domain rezwan.xyz.
# Run this when the domain is about to expire (or already has):
#
#   scripts/use_github_address.sh        show what would change
#   scripts/use_github_address.sh --go   change it, publish, and drop the domain on GitHub
#
# To use a domain again: put it back in CNAME and in "url:" of _config.yml, push, and set it
# under Settings > Pages on GitHub.
set -euo pipefail
cd "$(dirname "$0")/.."
ACCOUNT=rezwanh001
REPO=$ACCOUNT/$ACCOUNT.github.io
NEW=https://$ACCOUNT.github.io

if [[ ${1:-} != --go ]]; then
  echo "Would remove:  CNAME ($(cat CNAME 2>/dev/null || echo 'already gone'))"
  echo "Would change:  $(grep '^url:' _config.yml | cut -d' ' -f1,2)  ->  url: $NEW"
  echo "Would publish the site and remove the custom domain from GitHub Pages."
  echo "Run again with --go to do it."
  exit 0
fi

# LOCAL_ONLY=1 changes the files and stops; used to test a build without the domain.
if [[ -z ${LOCAL_ONLY:-} ]]; then
  [[ $(gh api user --jq .login) == "$ACCOUNT" ]] || { echo "Log in to gh as $ACCOUNT first."; exit 1; }
  git pull --quiet --rebase --autostash
fi
rm -f CNAME
sed -i "s|^url: .*|url: $NEW|" _config.yml
[[ -n ${LOCAL_ONLY:-} ]] && exit 0

if [[ -n $(git status --porcelain -- CNAME _config.yml) ]]; then
  git add -A -- CNAME _config.yml
  git commit --quiet -m "Serve the site from $ACCOUNT.github.io" -- CNAME _config.yml
  git -c credential.https://github.com.helper= \
    -c credential.https://github.com.helper='!f() { test "$1" = get && printf "username=rezwanh001\npassword=%s\n" "$(gh auth token)"; }; f' \
    push --quiet origin master
fi
# GitHub keeps forwarding to the domain until this setting is cleared.
echo '{"cname": null}' | gh api -X PUT "repos/$REPO/pages" --input -
echo "Done. $NEW works on its own in a few minutes."
