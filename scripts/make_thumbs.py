#!/usr/bin/env python3
"""Make the small WebP copies that the pages show instead of the full-size images.

Run it after adding a book cover, a publication preview or photos. Pages without a
copy show the original, so forgetting it only costs loading time.
Used by the "thumb" filter in _plugins/thumb.rb.
"""
import hashlib
import re
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/thumbs"
FOLDERS = ["assets/pdf/books", "assets/img/publication_preview", "assets/img/exploring", "assets/img/daily-amal"]
FILES = [
    "assets/img/rezwan_profile_pic.jpg",
    "assets/img/cert_2nd_place.png",
    "assets/img/cert_best_poster.png",
    "assets/img/IEEE_KW_Scholarship_2026.jpg",
]
WIDTH = 640

OUT.mkdir(exist_ok=True)
sources = [ROOT / f for f in FILES]
for folder in FOLDERS:
    sources += [p for p in sorted((ROOT / folder).rglob("*")) if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]

keep, before, after = set(), 0, 0
for src in sources:
    digest = hashlib.md5(src.read_bytes()).hexdigest()[:10]
    out = OUT / f"{re.sub(r'[^A-Za-z0-9_-]+', '-', src.stem)}-{digest}.webp"
    if not out.exists():
        with Image.open(src) as im:
            if getattr(im, "is_animated", False):
                continue
            im = ImageOps.exif_transpose(im)
            im = im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB")
            if im.width > WIDTH:
                im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
            im.save(out, "WEBP", quality=82, method=6)
        if out.stat().st_size > 0.8 * src.stat().st_size:
            out.unlink()  # the original is already small
            continue
    keep.add(out)
    before += src.stat().st_size
    after += out.stat().st_size

for old in set(OUT.glob("*.webp")) - keep:
    old.unlink()
print(f"{len(keep)} copies, {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")

# First frame of every travel video, so the Exploring page need not load the videos themselves
posters = ROOT / "assets/img/exploring-posters"
if shutil.which("ffmpeg"):
    posters.mkdir(exist_ok=True)
    for video in sorted((ROOT / "assets/img/exploring").rglob("*.mp4")):
        out = posters / f"{video.stem}.webp"
        if not out.exists():
            subprocess.run(
                ["ffmpeg", "-v", "error", "-ss", "0.1", "-i", str(video), "-frames:v", "1",
                 "-vf", "scale='min(640,iw)':-2", "-c:v", "libwebp", "-quality", "80", str(out)],
                check=True,
            )
