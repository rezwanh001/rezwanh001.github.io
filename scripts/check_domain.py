#!/usr/bin/env python3
"""
Keep the site alive if the paid domain is not renewed. Run every day by auto_update.sh.

While a domain is set, GitHub forwards rezwanh001.github.io to it, so an expired domain would
take both addresses down. This switches the site to rezwanh001.github.io
(scripts/use_github_address.sh --go) when either is true:

  1. the domain expires in 7 days or less, so it has not been renewed;
  2. the domain has not shown this site on 3 daily checks in a row.

It warns on the phone 30, 14 and 9 days before. If the expiry date cannot be read, rule 1 waits.
If the domain renews itself at the last minute, create the file "keep-domain" in the state folder
(~/.local/share/rezwan-site-sync): then only rule 2 applies.

    python scripts/check_domain.py            check, and switch if needed
    python scripts/check_domain.py --dry-run  only say what it would do
"""

import datetime
import json
import os
import subprocess
import sys

import requests

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
STATE_DIR = os.environ.get("SITE_SYNC_DIR") or os.path.expanduser("~/.local/share/rezwan-site-sync")
STATE_FILE = os.path.join(STATE_DIR, "domain.json")
REGISTRY = "https://rdap.centralnic.com/xyz/domain/"  # the official .xyz registry
REPO = "rezwanh001/rezwanh001.github.io"
OWN_PAGE = "Haque"  # on every page of the site, not on a parking page
SWITCH_DAYS = 7
WARN_DAYS = (30, 14, 9)
BROKEN_CHECKS = 3
UNKNOWN_CHECKS = 7


def expiry_date(domain):
    """The registry's expiry date, or None if it cannot be read."""
    try:
        r = requests.get(REGISTRY + domain, timeout=30)
        r.raise_for_status()
        for event in r.json()["events"]:
            if event["eventAction"] == "expiration":
                return datetime.date.fromisoformat(event["eventDate"][:10])
    except (requests.RequestException, ValueError, KeyError) as e:
        print(f"  ! expiry date not available: {e}")
    return None


def shows_site(domain):
    try:
        r = requests.get(f"https://{domain}/", timeout=30)
        return r.status_code == 200 and OWN_PAGE in r.text
    except requests.RequestException:
        return False


def decide(days_left, broken, keep=False):
    """The reason to switch, or None. days_left is None when the date is unknown."""
    if broken >= BROKEN_CHECKS:
        return f"the domain has not worked on {broken} daily checks in a row"
    if days_left is not None and days_left <= SWITCH_DAYS and not keep:
        return f"the domain ends in {days_left} days and has not been renewed"
    return None


def warning(days_left, warned):
    """The warning level (30, 14 or 9) that is due and not sent yet, or None."""
    if days_left is None:
        return None
    due = [w for w in WARN_DAYS if days_left <= w]
    return min(due) if due and min(due) not in warned else None


def tell(title, message, dry_run):
    print(f"  {title}: {message}")
    if not dry_run:
        from scholar_monitor import ntfy

        ntfy(title, message, tags="warning")


def main(dry_run):
    try:
        with open(STATE_FILE) as f:
            state = json.load(f)
    except (OSError, ValueError):
        state = {}

    def save():
        if not dry_run:
            with open(STATE_FILE, "w") as f:
                json.dump(state, f, indent=1)

    switch = [os.path.join(ROOT, "scripts", "use_github_address.sh"), "--go"]
    cname = os.path.join(ROOT, "CNAME")
    if not os.path.exists(cname):
        # Already switched. Make sure GitHub really stopped forwarding.
        if state.get("switching"):
            out = subprocess.run(["gh", "api", f"repos/{REPO}/pages", "--jq", ".cname"],
                                 capture_output=True, text=True, check=True).stdout.strip()
            if out and out != "null" and not dry_run:
                subprocess.run(switch, check=True)
            else:
                state.pop("switching")
                save()
        print("Domain: none set.")
        return

    with open(cname) as f:
        domain = f.read().strip()
    expires = expiry_date(domain)
    days_left = (expires - datetime.date.today()).days if expires else None
    broken = 0 if shows_site(domain) else state.get("broken", 0) + 1
    state["broken"] = broken
    if expires and state.get("expires") != str(expires):
        state.update(expires=str(expires), warned=[])  # new or renewed: warn again next time
    state["unknown"] = 0 if expires else state.get("unknown", 0) + 1
    if state["unknown"] == UNKNOWN_CHECKS:
        tell("Website domain check needs attention", "Its expiry date could not be read for a week.", dry_run)
    keep = os.path.exists(os.path.join(STATE_DIR, "keep-domain"))
    print(f"Domain: expires {expires or 'unknown'} ({days_left} days), "
          f"{'works' if not broken else f'NOT WORKING ({broken} checks)'}{', kept by choice' if keep else ''}")

    reason = decide(days_left, broken, keep)
    if reason:
        if dry_run:
            print(f"  would switch to the GitHub address: {reason}")
            return
        state["switching"] = True
        save()
        subprocess.run(switch, check=True)
        tell("Website moved to the GitHub address",
             f"Reason: {reason}. All pages now work at the github.io address.", dry_run)
        return

    level = None if keep else warning(days_left, state.get("warned", []))
    if level:
        tell(f"Website domain ends in {days_left} days",
             f"Renew it to keep it. Otherwise the site moves to the github.io address {SWITCH_DAYS} days before the end.",
             dry_run)
        state["warned"] = [w for w in WARN_DAYS if w >= level]
    if broken:
        tell("Website domain is not working", f"Check {broken} of {BROKEN_CHECKS}; then the site moves to the github.io address.", dry_run)
    save()


if __name__ == "__main__":
    main("--dry-run" in sys.argv[1:])
