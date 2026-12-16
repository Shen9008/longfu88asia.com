#!/usr/bin/env python3
"""Align blog Article JSON-LD with editorial E-E-A-T fields."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"

AUTHOR_BLOCK = """    "author": {
      "@type": "Person",
      "name": "Marcus Tan"
    },
    "reviewedBy": {
      "@type": "Person",
      "name": "Elena Vargas"
    },"""


def patch_ld(text: str) -> str:
    text = re.sub(
        r'"author":\s*\{\s*"@type":\s*"Organization"[\s\S]*?\},',
        AUTHOR_BLOCK.rstrip(","),
        text,
        count=1,
    )
    text = re.sub(
        r'"@id":\s*"https://longfu88asia\.com/blog/([^"]+)\.html"',
        r'"@id": "https://longfu88asia.com/blog/\1"',
        text,
    )
    if '"reviewedBy"' not in text and '"@type": "Article"' in text:
        text = text.replace(
            '"author": {\n      "@type": "Person",\n      "name": "Marcus Tan"\n    },',
            AUTHOR_BLOCK,
            1,
        )
    return text


def main() -> None:
    n = 0
    for path in BLOG.glob("*.html"):
        if path.name == "index.html":
            continue
        raw = path.read_text(encoding="utf-8")
        out = patch_ld(raw)
        if out != raw:
            path.write_text(out, encoding="utf-8")
            n += 1
    print(f"Patched {n} blog article(s).")


if __name__ == "__main__":
    main()