#!/usr/bin/env python3
"""Homepage SEO fixes: card titles, remove duplicate sections, blog alts."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"

SLOTS_CARD_OLD = '<h3 class="feature-card__title"><a href="live-casino.html">LongFu88 Live Casino &mdash; 240+ Tables</a></h3>'
SLOTS_CARD_NEW = '<h3 class="feature-card__title"><a href="blog/exploring-jackpot-opportunities-on-longfu88asia-casino.html">LongFu88 Slots &mdash; 920+ Games</a></h3>'

EDITORIAL = """        <aside class="editorial-meta editorial-meta--home container" role="contentinfo" aria-label="Editorial disclosure">
            <p class="editorial-meta__line">Guide by <strong>Marcus Tan</strong> · Reviewed by <strong>Elena Vargas</strong> · Last updated <time datetime="2026-12-13">13 December 2026</time> · <a href="about.html#editorial-standards">Editorial standards</a></p>
            <p class="editorial-meta__note">longfu88asia.com is independent — we do not operate LongFu88 or accept wagers. Verify licensing on the operator site before you deposit.</p>
        </aside>
"""

FAQ_SECTION = """        <section class="section" id="faq-section" aria-labelledby="faq-heading">
            <div class="container">
                <div class="prose prose--fluid">
                    <h2 id="faq-heading">LongFu88 FAQ &mdash; Common Questions</h2>
                    <p>For product-specific detail, use our <a href="live-casino.html">live casino guide</a>, <a href="sports-betting.html">sportsbook guide</a>, <a href="promotions.html">bonuses &amp; VIP</a>, and <a href="payments.html">payments guide</a> — each vertical is covered once there instead of repeating stats on this page.</p>

                    <h3>Is LongFu88 a legitimate online casino?</h3>
                    <p>LongFu88 publishes licensing and company details in its logged-in help area — verify the current regulator, licence number, and operator name on the official LongFu88 site before you deposit. RNG outcomes are tested by independent labs; see <a href="licensing.html">our licensing overview</a>.</p>

                    <h3>What is the difference between LongFu88 and LongFu88 Asia?</h3>
                    <p>LongFu88 is the global brand; LongFu88 Asia is the APAC configuration with local payments, 12-language support, and Asian fixture scheduling. Same wallet and catalogue.</p>

                    <h3>How do I withdraw money from LongFu88?</h3>
                    <p>Open the Cashier, match withdrawal method to deposit where possible, and complete KYC before your first payout. E-wallets are often fastest; bank wires take longer.</p>

                    <h3>What is Asian handicap?</h3>
                    <p>Asian handicap removes the draw by awarding virtual goals. Quarter lines split stakes across adjacent outcomes. LongFu88 lists Asian handicap on 250+ football leagues.</p>

                    <h2>Explore LongFu88 by country</h2>
                    <p><a href="longfu88-malaysia.html">LongFu88 Malaysia</a> · <a href="longfu88-vietnam.html">LongFu88 Vietnam</a> · <a href="longfu88-indonesia.html">LongFu88 Indonesia</a>. <strong>18+ only. Gamble responsibly.</strong></p>
                </div>
            </div>
        </section>

"""


def fix_blog_alts(text: str) -> str:
    def alt_for_block(m: re.Match) -> str:
        block = m.group(0)
        title_m = re.search(r'class="blog-card__title">([^<]+)', block)
        title = title_m.group(1).strip() if title_m else "LongFu88 player guide"
        meta_m = re.search(r'class="blog-card__meta">([^<&]+)', block)
        meta = meta_m.group(1).strip() if meta_m else "Guide"
        alt = f"{meta} — {title} — LongFu88 Asia blog"
        return re.sub(r'alt=""', f'alt="{alt}"', block, count=1)

    return re.sub(r'<article class="blog-card"[\s\S]*?</article>', alt_for_block, text)


def main() -> None:
    text = INDEX.read_text(encoding="utf-8")
    text = text.replace(SLOTS_CARD_OLD, SLOTS_CARD_NEW)
    if text.count(SLOTS_CARD_NEW) != 2:
        raise SystemExit(f"slot card replacements: {text.count(SLOTS_CARD_NEW)}")

    # Remove duplicate long-form vertical summaries (kept in #guide listicle + #facts table)
    text = re.sub(
        r'        <section class="section">\n            <div class="container">\n                <div class="prose prose--fluid">[\s\S]*?        </section>\n\n        <section class="section section--alt" id="player-guides"',
        FAQ_SECTION + '        <section class="section section--alt" id="player-guides"',
        text,
        count=1,
    )

    # Remove duplicate 3-card explore grid at bottom
    text = re.sub(
        r'\n        <div class="explore-anchor" id="explore-catalog"></div>[\s\S]*?        </section>\n    </main>',
        "\n    </main>",
        text,
        count=1,
    )

    if "editorial-meta--home" not in text:
        text = text.replace(
            '    <main id="main-content">\n',
            '    <main id="main-content">\n' + EDITORIAL + "\n",
            1,
        )

    text = fix_blog_alts(text)

    hero_old = (
        '<p class="hero__lead"><strong>LongFu88</strong> is one of Asia&rsquo;s most complete online gambling platforms: '
        "<strong>920+ online slots</strong>"
    )
    if hero_old in text:
        text = text.replace(
            '<p class="hero__lead"><strong>LongFu88</strong> is one of Asia&rsquo;s most complete online gambling platforms: <strong>920+ online slots</strong> from Pragmatic Play, PG Soft &amp; 60+ studios, <strong>240+ live dealer tables</strong> including Lightning Baccarat and Speed Roulette from Evolution Gaming, and a <strong>sportsbook</strong> covering <strong>38 sports &amp; 480+ leagues</strong> with Asian handicap lines. New players get <strong>200% match up to $1,500 + 60 free spins</strong>. Deposit via card, e-wallet, or USDT &mdash; withdrawals in <strong>2&ndash;24 hours</strong>. <strong>18+ only. Gamble responsibly.</strong></p>',
            '<p class="hero__lead">LongFu88 is one of Asia&rsquo;s most complete online gambling platforms: 920+ online slots from Pragmatic Play, PG Soft and 60+ studios, 240+ live dealer tables including Lightning Baccarat and Speed Roulette from Evolution Gaming, and a sportsbook covering 38 sports and 480+ leagues with Asian handicap lines. New players get 200% match up to $1,500 plus 60 free spins. Deposit via card, e-wallet, or USDT — withdrawals in 2–24 hours. <strong>18+ only. Gamble responsibly.</strong></p>',
        )

    INDEX.write_text(text, encoding="utf-8")
    print("index.html updated")


if __name__ == "__main__":
    main()