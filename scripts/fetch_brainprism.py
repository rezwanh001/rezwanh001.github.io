#!/usr/bin/env python3
"""
Sync The Brain Prism "Learning Path" playlists into _data/brainprism.json.

The channel (https://www.youtube.com/@TheBrainPrism) keeps one playlist per
curriculum part, named "Part X. <title> | The Brain Prism Learning Path", and
every video is titled "J2.1 <topic> | <section> #Shorts". That naming is all
this script relies on: a new playlist or video shows up on the site by itself.

Used by the /blog/world-models/ learning-path pages and by the site search.
No API key needed. The file is only rewritten when the content changes, and a
fetch that looks incomplete is refused so a YouTube hiccup can't empty the page.

Usage:  python scripts/fetch_brainprism.py
"""

import json
import os
import re
import sys
import time

import requests

CHANNEL = "https://www.youtube.com/@TheBrainPrism"
DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_data", "brainprism.json")
HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate",  # some Brotli decoders fail on YouTube's replies
}
PART_RE = re.compile(r"^Part ([A-Z])\. (.+?) \| The Brain Prism Learning Path$")
VIDEO_RE = re.compile(r"^([A-Z])(\d*)\.(\d+) (.+?)(?: \| (.+?))?(?: #Shorts)?$")

session = requests.Session()
session.headers.update(HEADERS)


def walk(node, key):
    """Yield every value stored under `key`, at any depth."""
    if isinstance(node, dict):
        for k, v in node.items():
            if k == key:
                yield v
            yield from walk(v, key)
    elif isinstance(node, list):
        for v in node:
            yield from walk(v, key)


def page(url, tries=5):
    """Return (html, ytInitialData), backing off when YouTube throttles."""
    problem = "no data in the page"
    for attempt in range(tries):
        try:
            r = session.get(url, timeout=30)
            r.raise_for_status()
            m = re.search(r"var ytInitialData = (\{.*?\});</script>", r.text, re.S)
            if m:
                return r.text, json.loads(m.group(1))
        except (requests.RequestException, ValueError) as e:
            problem = e
        time.sleep(4 * (attempt + 1))
    raise RuntimeError(f"could not read {url}: {problem}")


def everything(url, collect):
    """Collect items from a page and all of its continuations."""
    html, data = page(url)
    key = re.search(r'"INNERTUBE_API_KEY":"([^"]+)"', html).group(1)
    version = re.search(r'"INNERTUBE_CLIENT_VERSION":"([^"]+)"', html).group(1)
    found, seen = list(collect(data)), set()
    tokens = [c["token"] for c in walk(data, "continuationCommand") if "token" in c]
    while tokens and len(seen) < 25:
        token = tokens.pop(0)
        if token in seen:
            continue
        seen.add(token)
        r = session.post(
            f"https://www.youtube.com/youtubei/v1/browse?key={key}",
            json={
                "context": {"client": {"clientName": "WEB", "clientVersion": version, "hl": "en"}},
                "continuation": token,
            },
            timeout=30,
        )
        if not r.ok:
            continue
        more = r.json()
        found += collect(more)
        tokens += [c["token"] for c in walk(more, "continuationCommand") if "token" in c]
    return found


def lockup_title(item):
    return item["metadata"]["lockupMetadataViewModel"]["title"]["content"]


def playlists(data):
    return [
        (item["contentId"], lockup_title(item))
        for item in walk(data, "lockupViewModel")
        if "PLAYLIST" in item.get("contentType", "")
    ]


def videos(data):
    out = []
    for item in walk(data, "shortsLockupViewModel"):
        title = next((t.get("content") for t in walk(item, "primaryText")), None)
        out.append((next(walk(item, "videoId"), None), title))
    for item in walk(data, "lockupViewModel"):
        if "VIDEO" in item.get("contentType", ""):
            out.append((item["contentId"], lockup_title(item)))
    return [(v, t) for v, t in out if v and t]


def build():
    parts = {}
    for playlist, name in everything(f"{CHANNEL}/playlists", playlists):
        m = PART_RE.match(name)
        if m:
            parts[m.group(1)] = {"code": m.group(1), "title": m.group(2), "playlist": playlist}

    for part in parts.values():
        time.sleep(1)
        sections = {}
        for video, title in everything(f"https://www.youtube.com/playlist?list={part['playlist']}", videos):
            m = VIDEO_RE.match(title)
            if not m:
                print(f"  ? title not understood, skipped: {title}", file=sys.stderr)
                continue
            letter, number, item, topic, section = m.groups()
            sec = sections.setdefault(
                letter + number, {"code": letter + number, "title": part["title"], "videos": {}}
            )
            if section:
                sec["title"] = section
            sec["videos"][video] = {"id": video, "n": f"{letter}{number}.{item}", "order": int(item), "title": topic}
        part["sections"] = []
        for sec in sorted(sections.values(), key=lambda s: (s["code"][0], int(s["code"][1:] or 0))):
            ordered = sorted(sec["videos"].values(), key=lambda v: v["order"])
            sec["videos"] = [{k: v[k] for k in ("id", "n", "title")} for v in ordered]
            part["sections"].append(sec)
        part["count"] = sum(len(s["videos"]) for s in part["sections"])
        print(f"  Part {part['code']}: {part['count']} videos")

    ordered = [parts[c] for c in sorted(parts)]
    return {"channel": CHANNEL, "total": sum(p["count"] for p in ordered), "parts": ordered}


def main():
    old = {}
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, encoding="utf-8") as f:
            old = json.load(f)
    new = build()

    if len(new["parts"]) < len(old.get("parts", [])) or new["total"] < 0.9 * old.get("total", 0) or not new["total"]:
        sys.exit(f"refusing to write: got {new['total']} videos, had {old.get('total', 0)}")
    if new == old:
        print("no change")
        return
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(new, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"wrote {new['total']} videos in {len(new['parts'])} parts")


if __name__ == "__main__":
    main()
