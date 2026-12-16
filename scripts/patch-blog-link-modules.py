#!/usr/bin/env python3
"""Add platform hub blocks and sidebar internal links to all blog articles."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"

SIDEBAR_BLOCK = """
            <ul class="blog-sidebar-hubs">
              <li><a href="/live-casino.html">Live casino guide</a></li>
              <li><a href="/sports-betting.html">Sportsbook &amp; Asian handicap</a></li>
              <li><a href="/payments.html">Payments &amp; withdrawals</a></li>
              <li><a href="/promotions.html">Bonuses &amp; VIP</a></li>
              <li><a href="/licensing.html">Licensing &amp; trust</a></li>
              <li><a href="/help.html">Help centre</a></li>
              <li><a href="/responsible-gambling.html">Responsible gambling</a></li>
              <li><a href="/about.html#editorial-standards">Editorial standards</a></li>
            </ul>
"""

HUB_SECTION = """
          <section class="blog-platform-hubs" aria-labelledby="blog-platform-hubs-heading">
            <h2 id="blog-platform-hubs-heading" class="section__title">Related platform guides</h2>
            <p class="pre-footer-links__intro">Jump to our main LongFu88 hubs for mechanics, payments, and safer play — complementary to this article.</p>
            <ul class="blog-platform-hubs__list">
              <li><a href="/index.html">LongFu88 review (home)</a></li>
              <li><a href="/live-casino.html">Live casino tables</a></li>
              <li><a href="/sports-betting.html">Sports betting markets</a></li>
              <li><a href="/payments.html">Deposits &amp; withdrawals</a></li>
              <li><a href="/promotions.html">Welcome bonus &amp; VIP</a></li>
              <li><a href="/licensing.html">Licensing verification</a></li>
              <li><a href="/longfu88-malaysia.html">Malaysia guide</a></li>
              <li><a href="/longfu88-vietnam.html">Vietnam guide</a></li>
              <li><a href="/longfu88-indonesia.html">Indonesia guide</a></li>
            </ul>
          </section>
"""


def main() -> None:
    n_sidebar = n_hubs = 0
    for path in BLOG.glob("*.html"):
        if path.name == "index.html":
            continue
        text = path.read_text(encoding="utf-8")
        orig = text
        if "blog-sidebar-hubs" not in text and "blog-sidebar-cta__text" in text:
            text = text.replace(
                '<p class="blog-sidebar-cta__text">',
                SIDEBAR_BLOCK + '\n            <p class="blog-sidebar-cta__text">',
                1,
            )
            n_sidebar += 1
        if "blog-platform-hubs" not in text and "blog-inline-cta" in text:
            text = text.replace(
                '<section class="section section--tight blog-inline-cta"',
                HUB_SECTION + '\n          <section class="section section--tight blog-inline-cta"',
                1,
            )
            n_hubs += 1
        if text != orig:
            path.write_text(text, encoding="utf-8")
    tpl = ROOT / "scripts" / "templates" / "article.template.html"
    t = tpl.read_text(encoding="utf-8")
    if "blog-sidebar-hubs" not in t:
        t = t.replace(
            '<p class="blog-sidebar-cta__text">',
            SIDEBAR_BLOCK + "\n            <p class=\"blog-sidebar-cta__text\">",
            1,
        )
    if "blog-platform-hubs" not in t:
        t = t.replace(
            '<section class="section section--tight blog-inline-cta"',
            HUB_SECTION + "\n          <section class=\"section section--tight blog-inline-cta\"",
            1,
        )
    tpl.write_text(t, encoding="utf-8")
    print(f"Sidebar: {n_sidebar}, hub sections: {n_hubs}, template updated")


if __name__ == "__main__":
    main()