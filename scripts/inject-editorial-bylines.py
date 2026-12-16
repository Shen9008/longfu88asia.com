#!/usr/bin/env python3
"""Add editorial byline block to blog posts missing it."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"

BYLINE_BLOCK = """
        <div class="editorial-meta editorial-meta--article" role="contentinfo" aria-label="Editorial disclosure">
          <p class="editorial-meta__line">Guide by <strong>Marcus Tan</strong> · Reviewed by <strong>Elena Vargas</strong> · <a href="/about.html#editorial-standards">Editorial standards</a></p>
          <p class="editorial-meta__note">Independent guide — longfu88asia.com does not operate LongFu88 or accept wagers.</p>
        </div>
"""

MARKER = 'class="editorial-meta editorial-meta--article"'


def main() -> None:
    n = 0
    for path in BLOG.glob("*.html"):
        if path.name == "index.html":
            continue
        text = path.read_text(encoding="utf-8")
        if MARKER in text:
            continue
        anchor = '<div class="blog-article-hero__byline">'
        if anchor not in text:
            continue
        # Insert after closing byline div (first </div> after byline opening — use hero share as boundary)
        insert_after = text.find("</div>", text.find(anchor))
        if insert_after < 0:
            continue
        insert_after += len("</div>")
        text = text[:insert_after] + BYLINE_BLOCK + text[insert_after:]
        path.write_text(text, encoding="utf-8")
        n += 1
        print("byline", path.name)

    # Template
    tpl = ROOT / "scripts" / "templates" / "article.template.html"
    t = tpl.read_text(encoding="utf-8")
    if MARKER not in t:
        t = t.replace(
            "</div>\n        <div class=\"blog-share\"",
            BYLINE_BLOCK + "\n        </div>\n        <div class=\"blog-share\"",
            1,
        )
        tpl.write_text(t, encoding="utf-8")
        print("template updated")
    print(f"Injected into {n} blog post(s).")


if __name__ == "__main__":
    main()