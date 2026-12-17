#!/bin/bash
# Put the Web3Forms access key into contact.html through a pull request.
#
#   tools/set-form-key.sh <access-key>
#
# The key is public by design (it sits in the page, locked to this one inbox), so it is safe in the repo.
# Create it at https://web3forms.com/ with the business inbox, confirm the email, then run this.
# Afterwards: merge the PR, run tools/launch.sh, and send one test enquiry from /contact.
set -euo pipefail
KEY="${1:-}"
[[ "$KEY" =~ ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$ ]] \
  || { echo "That does not look like a Web3Forms access key (it is a UUID like 1234abcd-...)."; exit 1; }

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"
[ -z "$(git status --porcelain)" ] || { echo "Uncommitted changes in $REPO. Commit or stash them first."; exit 1; }
git fetch -q origin
git checkout -q main
git pull -q origin main
grep -q 'WEB3FORMS_ACCESS_KEY_PLACEHOLDER' contact.html \
  || { echo "contact.html on main has no placeholder. Either the key is already set or the Web3Forms PR is not merged yet."; exit 1; }

BR="form-key-$(date +%Y%m%d%H%M)"
git checkout -q -b "$BR"
sed -i.bak "s/WEB3FORMS_ACCESS_KEY_PLACEHOLDER/$KEY/" contact.html && rm -f contact.html.bak
git add contact.html
git -c user.name="Ajith Srikanth" -c user.email="245060650+dreamerskymaster@users.noreply.github.com" \
  commit -q -m "Contact form: set the Web3Forms access key"
git push -q -u origin "$BR"
gh pr create --fill --base main --head "$BR" \
  --title "Contact form: set the Web3Forms access key" \
  --body "Replaces the placeholder with the real (public) Web3Forms access key so the form delivers to the business inbox. Merge, run tools/launch.sh, then send one test enquiry."
