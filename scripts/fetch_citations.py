#!/usr/bin/env python3
"""
Fetch per-paper Google Scholar citation counts and profile stats,
then cache them in _data/scholar_citations.yml and _data/scholar.yml.

Usage:
    python scripts/fetch_citations.py

This script reads google_scholar_id values from _bibliography/papers.bib,
reads all citation counts from the Scholar profile page in one request (papers
the profile does not list are looked up one by one), and writes them to
_data/scholar_citations.yml so the Jekyll plugin can use cached values
instead of live-scraping (which gets blocked on CI servers).

It also scrapes profile-level statistics (total citations, h-index,
i10-index, and yearly citation counts) and saves them to _data/scholar.yml.
"""

import re
import time
import random
import yaml
import os
import requests
from bs4 import BeautifulSoup

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.join(SCRIPT_DIR, '..')
BIB_FILE = os.path.join(ROOT_DIR, '_bibliography', 'papers.bib')
CACHE_FILE = os.path.join(ROOT_DIR, '_data', 'scholar_citations.yml')
SCHOLAR_FILE = os.path.join(ROOT_DIR, '_data', 'scholar.yml')
SCHOLAR_USER_ID = 'HaI-oFUAAAAJ'

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                  '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

# Rotating user-agents + retry/backoff help ride out Google Scholar's
# intermittent 403/429 rate-limiting of shared CI IPs.
USER_AGENTS = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
    '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 '
    '(KHTML, like Gecko) Version/17.1 Safari/605.1.15',
    'Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0',
]

_SESSION = requests.Session()


def http_get(url, timeout=15, retries=3):
    """GET with rotating UA and backoff on rate-limit/5xx responses."""
    last = None
    for attempt in range(retries):
        ua = USER_AGENTS[attempt % len(USER_AGENTS)]
        try:
            resp = _SESSION.get(
                url,
                headers={'User-Agent': ua, 'Accept-Language': 'en-US,en;q=0.9'},
                timeout=timeout,
            )
            if resp.status_code in (403, 429, 500, 502, 503):
                last = resp
                time.sleep(random.uniform(3, 8) * (attempt + 1))
                continue
            resp.raise_for_status()
            return resp
        except requests.RequestException as e:
            last = e
            time.sleep(random.uniform(2, 5) * (attempt + 1))
    if isinstance(last, requests.Response):
        last.raise_for_status()
    raise last if last is not None else RuntimeError(f'request failed: {url}')


def extract_article_ids(bib_path):
    """Extract all google_scholar_id values from the .bib file."""
    ids = []
    pattern = re.compile(r'^\s*google_scholar_id\s*=\s*\{(.+?)\}', re.MULTILINE)
    with open(bib_path, 'r') as f:
        content = f.read()
    for match in pattern.finditer(content):
        article_id = match.group(1).strip()
        if article_id not in ids:
            ids.append(article_id)
    return ids


def fetch_citation_count(user_id, article_id):
    """Fetch citation count for a single article from Google Scholar."""
    url = (
        f"https://scholar.google.com/citations?view_op=view_citation&hl=en"
        f"&user={user_id}&citation_for_view={user_id}:{article_id}"
    )
    try:
        resp = http_get(url)
        soup = BeautifulSoup(resp.text, 'html.parser')

        # Try meta description first
        for meta in soup.find_all('meta'):
            content = meta.get('content', '')
            match = re.search(r'Cited by (\d[\d,]*)', content)
            if match:
                return int(match.group(1).replace(',', ''))

        # Try the citation count field on the page
        cited_by = soup.find('a', string=re.compile(r'Cited by'))
        if cited_by:
            match = re.search(r'Cited by (\d[\d,]*)', cited_by.text)
            if match:
                return int(match.group(1).replace(',', ''))

        # If the article page itself loaded, zero citations can be a valid result.
        page_has_article = (
            soup.find(id='gsc_oci_title') is not None
            or soup.find('div', id='gsc_oci_view_content') is not None
            or 'citation_for_view' in resp.url
        )
        if page_has_article:
            return 0

        print(f"  Scholar article page for {article_id} did not contain citation markup; likely blocked.")
        return None
    except Exception as e:
        print(f"  Error fetching {article_id}: {e}")
        return None


def fetch_profile_stats(user_id):
    """
    Fetch profile-level Google Scholar statistics:
    total citations, h-index, i10-index (all-time and recent),
    plus yearly citation counts. Also returns {article id: citations} for the
    papers listed on the profile.
    """
    url = f"https://scholar.google.com/citations?user={user_id}&hl=en&cstart=0&pagesize=100"
    stats = {
        'citations': {'all': '0', 'recent': '0'},
        'h_index': {'all': '0', 'recent': '0'},
        'i10_index': {'all': '0', 'recent': '0'},
        'since_year': '2021',
        'cites_per_year': {},
    }
    try:
        resp = http_get(url)
        soup = BeautifulSoup(resp.text, 'html.parser')

        # --- Table stats (citations, h-index, i10-index) ---
        table = soup.find('table', id='gsc_rsb_st')
        if table:
            # Detect the "Since XXXX" year from table header
            header_row = table.find('tr')
            if header_row:
                headers = header_row.find_all('th')
                for th in headers:
                    year_match = re.search(r'Since\s+(\d{4})', th.get_text())
                    if year_match:
                        stats['since_year'] = year_match.group(1)
            rows = table.find_all('tr')
            for row in rows:
                cells = row.find_all('td')
                if len(cells) >= 3:
                    label = cells[0].get_text(strip=True).lower()
                    val_all = cells[1].get_text(strip=True)
                    val_recent = cells[2].get_text(strip=True)
                    if 'citations' in label:
                        stats['citations'] = {'all': val_all, 'recent': val_recent}
                    elif 'h-index' in label:
                        stats['h_index'] = {'all': val_all, 'recent': val_recent}
                    elif 'i10-index' in label:
                        stats['i10_index'] = {'all': val_all, 'recent': val_recent}

        # --- Yearly citation histogram ---
        chart_div = soup.find('div', class_='gsc_md_hist_b')
        if chart_div:
            years_row = soup.find('div', class_='gsc_md_hist_w')
            if years_row:
                year_spans = years_row.find_all('span', class_='gsc_g_t')
                bar_spans = chart_div.find_all('a', class_='gsc_g_a')
                years = [s.get_text(strip=True) for s in year_spans]
                counts = []
                for bar in bar_spans:
                    span = bar.find('span', class_='gsc_g_al')
                    if span:
                        counts.append(span.get_text(strip=True))
                    else:
                        counts.append('0')
                for y, c in zip(years, counts):
                    stats['cites_per_year'][y] = c

        has_summary = any(
            stats[key]['all'] != '0' or stats[key]['recent'] != '0'
            for key in ('citations', 'h_index', 'i10_index')
        )
        has_histogram = len(stats['cites_per_year']) > 0

        if not table and not chart_div:
            print("Profile stats page did not contain Scholar stats markup; likely blocked.")
            return None, {}

        if not has_summary and not has_histogram:
            print("Profile stats fetch returned empty values; keeping existing cached stats.")
            return None, {}

        counts_by_id = {}
        for row in soup.find_all('tr', class_='gsc_a_tr'):
            link = row.find('a', class_='gsc_a_at')
            cited = row.find('a', class_='gsc_a_ac')
            match = re.search(r'citation_for_view=[^:]+:([A-Za-z0-9_-]+)', link.get('href', '')) if link else None
            if match and cited is not None:
                counts_by_id[match.group(1)] = int(re.sub(r'\D', '', cited.get_text()) or 0)

        print(f"Profile stats: citations={stats['citations']['all']}, "
              f"h-index={stats['h_index']['all']}, "
              f"i10-index={stats['i10_index']['all']}")
        print(f"Yearly citations: {stats['cites_per_year']}")
        return stats, counts_by_id
    except Exception as e:
        print(f"Error fetching profile stats: {e}")
        return None, {}


def suspicious_drop(old, new):
    """Citations fall by a few now and then; a large fall means a broken page."""
    return new < old * 0.9 - 3


def save_scholar_stats(scholar_path, stats):
    """Save profile-level scholar stats to _data/scholar.yml."""
    with open(scholar_path, 'w') as f:
        yaml.dump(stats, f, default_flow_style=False, sort_keys=True)
    print(f"Profile stats saved to {scholar_path}")


def load_cache(cache_path):
    """Load existing cache if available."""
    if os.path.exists(cache_path):
        with open(cache_path, 'r') as f:
            data = yaml.safe_load(f) or {}
        return data
    return {}


def load_yaml_file(path):
    """Load a YAML file if present; otherwise return an empty dict."""
    if os.path.exists(path):
        with open(path, 'r') as f:
            return yaml.safe_load(f) or {}
    return {}


def save_cache(cache_path, data):
    """Save citation cache to YAML file."""
    with open(cache_path, 'w') as f:
        yaml.dump(data, f, default_flow_style=False, sort_keys=True)


def main():
    # --- Fetch profile-level stats ---
    print("Fetching Google Scholar profile stats...")
    time.sleep(random.uniform(1.0, 3.0))
    existing_profile_stats = load_yaml_file(SCHOLAR_FILE)
    profile_stats, listed = fetch_profile_stats(SCHOLAR_USER_ID)
    if profile_stats and existing_profile_stats:
        old_total = int(existing_profile_stats['citations']['all'])
        new_total = int(profile_stats['citations']['all'])
        if suspicious_drop(old_total, new_total):
            print(f"Total fell from {old_total} to {new_total}; ignoring this page.")
            profile_stats, listed = None, {}
    if profile_stats is None:
        profile_stats = existing_profile_stats
        print("Keeping existing cached profile stats.")
    save_scholar_stats(SCHOLAR_FILE, profile_stats)
    print()

    # --- Fetch per-paper citation counts ---
    print(f"Reading article IDs from {BIB_FILE}...")
    article_ids = extract_article_ids(BIB_FILE)
    print(f"Found {len(article_ids)} articles with google_scholar_id.\n")

    cache = load_cache(CACHE_FILE)
    updated = 0
    failed = 0

    for i, article_id in enumerate(article_ids, 1):
        print(f"[{i}/{len(article_ids)}] Fetching citations for {article_id}...", end=' ')

        count = listed.get(article_id)
        if count is None:
            # Random delay to avoid rate limiting
            time.sleep(random.uniform(2.0, 5.0))
            count = fetch_citation_count(SCHOLAR_USER_ID, article_id)
        if count is not None and suspicious_drop(cache.get(article_id, 0), count):
            print(f"{cache[article_id]} => {count} looks wrong;", end=' ')
            count = None
        if count is not None:
            cache[article_id] = count
            updated += 1
            print(f"=> {count}")
        else:
            failed += 1
            print("=> FAILED (keeping old value if exists)")

    save_cache(CACHE_FILE, cache)
    print(f"\nDone! Updated {updated} articles, {failed} failed.")
    print(f"Cache saved to {CACHE_FILE}")


if __name__ == '__main__':
    main()
