#!/usr/bin/env python3
"""Replace vague licensing claims and normalize affiliate link rel attributes."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

LICENSE_PATTERNS = [
    (
        re.compile(
            r"operates under a valid gaming licence",
            re.I,
        ),
        "publishes licensing and company details in its logged-in help area — verify the current regulator, licence number, and operator name on the official LongFu88 site before you deposit",
    ),
    (
        re.compile(r"LongFu88 operates under a valid gaming licence\.?", re.I),
        "LongFu88 displays licensing information in its account area; verify regulator details on the official operator site before you deposit.",
    ),
    (
        re.compile(
            r"is a licensed online casino and sportsbook operating across Southeast Asia",
            re.I,
        ),
        "is an online casino and sportsbook brand marketed across Southeast Asia — confirm current licensing on the operator site",
    ),
    (
        re.compile(
            r"is a licensed online casino and sportsbook serving players across",
            re.I,
        ),
        "is an online casino and sportsbook serving players across",
    ),
    (
        re.compile(r"LongFu88 is a licensed online gambling platform", re.I),
        "LongFu88 is an online gambling platform",
    ),
]

AFFILIATE_HOSTS = ("lynmonkel.com", "spin96aus.com", "fun88cambodia.com")


def patch_file(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    original = text

    for pattern, repl in LICENSE_PATTERNS:
        text = pattern.sub(repl, text)

    for host in AFFILIATE_HOSTS:
        # Add nofollow sponsored to affiliate outbound links missing it.
        def fix_rel(m: re.Match) -> str:
            tag = m.group(0)
            if "nofollow" in tag and "sponsored" in tag:
                return tag
            if 'rel="' in tag:
                return re.sub(
                    r'rel="([^"]*)"',
                    lambda rm: f'rel="nofollow sponsored {" ".join(rm.group(1).split())}"'.replace(
                        "  ", " "
                    ).strip()
                    if "nofollow" not in rm.group(1)
                    else rm.group(0),
                    tag,
                    count=1,
                )
            return tag.replace("<a ", '<a rel="nofollow sponsored noopener noreferrer" ', 1)

        text = re.sub(
            rf'<a([^>]*href="https?://[^"]*{re.escape(host)}[^"]*"[^>]*)>',
            fix_rel,
            text,
            flags=re.I,
        )

    # data-signup-link: ensure nofollow in rel
    text = re.sub(
        r'rel="noopener noreferrer sponsored"',
        'rel="nofollow sponsored noopener noreferrer"',
        text,
    )

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def main() -> None:
    changed = 0
    for path in ROOT.rglob("*.html"):
        if "node_modules" in path.parts:
            continue
        if patch_file(path):
            print("updated", path.relative_to(ROOT))
            changed += 1
    js = ROOT / "js" / "load-partials.js"
    if patch_file(js):
        print("updated js/load-partials.js")
        changed += 1
    print(f"Done. {changed} file(s) changed.")


if __name__ == "__main__":
    main()