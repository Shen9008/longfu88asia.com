/**
 * Injects premium accent bands, spotlights, and section bleeds (all pages).
 */
(function () {
    'use strict';

    var PAGE_CONFIG = {
        index: {
            visual: 'premium-slots',
            alt: 'Premium slot reels with gold and crimson accent lighting',
            band: ['1,480+ GAMES', '240+ LIVE TABLES', '38 SPORTS', '16 PAYMENT METHODS', 'ASIAN HANDICAP FIRST'],
            skipSpotlight: true
        },
        'live-casino': {
            visual: 'premium-live',
            alt: 'Live casino baccarat and roulette with holographic HUD lighting',
            band: ['240+ LIVE TABLES', 'BACCARAT · ROULETTE · BLACKJACK', 'LIMITS BEFORE YOU SIT', 'EVOLUTION-POWERED STREAMS'],
            spotlight: {
                eyebrow: 'Inside the live lobby',
                title: 'Match table tempo to your bankroll',
                lead: 'Compare house edge first, then stream quality and minimums. Asian players gravitate to baccarat banker for the 1.06% baseline edge.',
                stats: [
                    { v: '240+', l: 'Live tables' },
                    { v: '1.06%', l: 'Banker edge' },
                    { v: 'HD', l: 'Adaptive video' }
                ]
            }
        },
        'sports-betting': {
            visual: 'premium-sports',
            alt: 'Sportsbook football and basketball with holographic odds display',
            band: ['38 SPORTS', '480+ LEAGUES', 'ASIAN HANDICAP', 'IN-PLAY LINES', 'SHARED WALLET'],
            spotlight: {
                eyebrow: 'Sportsbook depth',
                title: 'Build slips around markets you understand',
                lead: 'Asian handicap removes the draw; quarter lines split stakes. Confirm prices in the bet slip—our tables are educational snapshots only.',
                stats: [
                    { v: '38', l: 'Sports' },
                    { v: '480+', l: 'Leagues' },
                    { v: '24/7', l: 'In-play' }
                ]
            }
        },
        payments: {
            visual: 'premium-payments',
            alt: 'Digital wallets cards and stablecoin payments with secure lock motif',
            band: ['CARDS · EWALLETS · CRYPTO', 'MATCH DEPOSIT METHOD', 'KYC BEFORE FIRST CASHOUT', '2–24H TYPICAL PAYOUTS'],
            spotlight: {
                eyebrow: 'Cashier',
                title: 'Fund once, play everywhere',
                lead: 'Sixteen payment families share one wallet with casino and sportsbook. Matching withdrawal rails to deposits speeds approvals.',
                stats: [
                    { v: '16', l: 'Method families' },
                    { v: 'USDT', l: 'TRC20 option' },
                    { v: '2–24h', l: 'Withdrawal window' }
                ]
            }
        },
        promotions: {
            visual: 'premium-promotions',
            alt: 'VIP promotions treasure and gold coins',
            band: ['200% WELCOME', '60 FREE SPINS', 'VIP CASHBACK UP TO 10%', 'MISSION COINS', 'READ TERMS FIRST'],
            spotlight: {
                eyebrow: 'Offers',
                title: 'Bonuses are tools—not free money',
                lead: 'Check wagering, max bet, game weighting, and expiry in the live promo modal before you opt in.',
                stats: [
                    { v: '200%', l: 'Welcome match' },
                    { v: '25', l: 'VIP levels' },
                    { v: '10%', l: 'Max cashback' }
                ]
            }
        },
        licensing: {
            visual: 'premium-trust',
            alt: 'Trust shield and certification motif',
            band: ['RNG TESTED', 'STUDIO CERTIFICATIONS', 'VERIFY LICENCE IN-APP', '18+ ONLY'],
            spotlight: {
                eyebrow: 'Trust framework',
                title: 'Confirm licensing on the operator site',
                lead: 'Independent labs test RNG output; tier-1 studios carry separate registrations. We summarise— you verify before depositing.',
                stats: [
                    { v: 'eCOGRA', l: 'Lab testing' },
                    { v: '62+', l: 'Studios' },
                    { v: 'IBIA', l: 'Sports integrity' }
                ]
            }
        },
        help: {
            visual: 'premium-help',
            alt: 'Customer support headset with chat hologram',
            band: ['LOGIN FIXES', 'PAYMENTS', 'BONUS RULES', '24/7 LIVE CHAT'],
            spotlight: {
                eyebrow: 'Help center',
                title: 'Troubleshoot before you escalate',
                lead: 'Most issues are cache, VPN, or KYC prep. Gather screenshots and ticket IDs when you contact support.',
                stats: [
                    { v: '12', l: 'Languages' },
                    { v: '24/7', l: 'Chat' },
                    { v: 'KYC', l: 'Prep early' }
                ]
            }
        },
        about: {
            visual: 'premium-about',
            alt: 'Editorial magnifying glass and casino chips still life',
            band: ['INDEPENDENT GUIDE', 'EDITORIAL STANDARDS', 'AFFILIATE DISCLOSURE', 'NO WAGERS HERE'],
            spotlight: {
                eyebrow: 'Who we are',
                title: 'Independent LongFu88 coverage for APAC',
                lead: 'We do not operate the casino. Our reviewers compare public stats, payments, and safer-play tools so you can decide informed.',
                stats: [
                    { v: '29+', l: 'Player guides' },
                    { v: '3', l: 'Country hubs' },
                    { v: '18+', l: 'Adults only' }
                ]
            }
        },
        'responsible-gambling': {
            visual: 'premium-responsible',
            alt: 'Balanced scale representing responsible play',
            band: ['DEPOSIT LIMITS', 'COOL-OFF', 'SELF-EXCLUSION', 'GAMBLE RESPONSIBLY'],
            spotlight: {
                eyebrow: 'Safer play',
                title: 'Tools beat willpower alone',
                lead: 'Set limits before excitement peaks. If play stops feeling fun, use operator controls and local support lines immediately.',
                stats: [
                    { v: 'Limits', l: 'In-account' },
                    { v: 'Timers', l: 'Session caps' },
                    { v: 'Help', l: 'Linked resources' }
                ]
            }
        },
        'longfu88-malaysia': {
            visual: 'premium-regional',
            alt: 'Southeast Asia skyline with gold accent lighting',
            band: ['MALAYSIA PLAYERS', 'MYR RAILS', 'LATE-NIGHT FOOTBALL', 'MOBILE-FIRST'],
            spotlight: {
                eyebrow: 'Malaysia',
                title: 'Local payments and peak match times',
                lead: 'Maybank/CIMB transfers, English and Malay support, and European kick-offs after work—context for MY players.',
                stats: [
                    { v: 'MYR', l: 'Local rails' },
                    { v: '4G', l: 'Live streams' },
                    { v: 'AH', l: 'Handicap lines' }
                ]
            }
        },
        'longfu88-vietnam': {
            visual: 'premium-regional',
            alt: 'Southeast Asia skyline with gold accent lighting',
            band: ['VIETNAM PLAYERS', 'VND WALLETS', 'ESPORTS FOCUS', 'MOBILE LOBBY'],
            spotlight: {
                eyebrow: 'Vietnam',
                title: 'Esports and mobile-first habits',
                lead: 'VND funding, Vietnamese UI options, and tier-1 esports calendars matter more than generic slot lists.',
                stats: [
                    { v: 'VND', l: 'Funding' },
                    { v: 'Esports', l: 'Core vertical' },
                    { v: '12', l: 'Languages' }
                ]
            }
        },
        'longfu88-indonesia': {
            visual: 'premium-regional',
            alt: 'Southeast Asia skyline with gold accent lighting',
            band: ['INDONESIA PLAYERS', 'IDR PAYMENTS', 'MOBILE HEAVY', 'RAMADAN SCHEDULES'],
            spotlight: {
                eyebrow: 'Indonesia',
                title: 'IDR rails and smartphone play',
                lead: 'Portrait lobby, local bank transfers, and planning around religious calendars keeps sessions comfortable.',
                stats: [
                    { v: 'IDR', l: 'Local rails' },
                    { v: 'Mobile', l: 'No app needed' },
                    { v: '24/7', l: 'Support' }
                ]
            }
        },
        blog: {
            visual: 'premium-mobile',
            alt: 'Smartphone casino app with gold HUD ring',
            band: ['PLAYER GUIDES', 'PAYMENTS', 'LIVE CASINO', 'SPORTS MARKETS', 'SAFER PLAY'],
            spotlight: {
                eyebrow: 'LongFu88 Asia blog',
                title: 'Independent guides—updated with the lobby',
                lead: 'Browse fixes, strategy context, and payment timelines without marketing fluff.',
                stats: [
                    { v: '29', l: 'Articles' },
                    { v: '2026', l: 'Updated' },
                    { v: '18+', l: 'Readers only' }
                ]
            }
        },
        terms: {
            visual: 'premium-trust',
            alt: 'Trust and legal documentation motif',
            band: ['SITE TERMS', 'EDITORIAL USE', '18+ ONLY'],
            skipSpotlight: true
        },
        privacy: {
            visual: 'premium-trust',
            alt: 'Privacy and data protection motif',
            band: ['PRIVACY POLICY', 'COOKIES', 'CONTACT'],
            skipSpotlight: true
        },
        404: {
            visual: 'premium-slots',
            alt: 'Casino games collage',
            band: ['PAGE NOT FOUND', 'RETURN HOME', 'EXPLORE GUIDES'],
            skipSpotlight: true
        }
    };

    function inferVisualFromSlug(slug) {
        var s = String(slug || '').toLowerCase();
        if (/withdraw|payment|deposit|transaction|digital-payment/.test(s)) return { file: 'premium-payments', alt: 'Payments and withdrawals visual' };
        if (/login|password/.test(s)) return { file: 'premium-help', alt: 'Login help visual' };
        if (/mobile|smartphone/.test(s)) return { file: 'premium-mobile', alt: 'Mobile play visual' };
        if (/live|dealer|baccarat|roulette|blackjack|table-game/.test(s)) return { file: 'premium-live', alt: 'Live casino visual' };
        if (/sport|football|handicap|betting|esport/.test(s)) return { file: 'premium-sports', alt: 'Sportsbook visual' };
        if (/jackpot|slot|megaway|spin|trending-slot/.test(s)) return { file: 'premium-slots', alt: 'Slots visual' };
        if (/promo|bonus|cashback|reward|vip|seasonal/.test(s)) return { file: 'premium-promotions', alt: 'Promotions visual' };
        if (/fair|trust|secure|licen|gaming-standard/.test(s)) return { file: 'premium-trust', alt: 'Fair gaming visual' };
        if (/habit|risk|responsible|smart-gameplay|managing-risk/.test(s)) return { file: 'premium-responsible', alt: 'Responsible play visual' };
        return { file: 'premium-about', alt: 'LongFu88 Asia editorial visual' };
    }

    function imgSrc(file) {
        return '/images/premium/' + file + '.webp';
    }

    function buildBand(phrases) {
        var dup = phrases.concat(phrases);
        var inner = dup.map(function (t) {
            return '<span>' + escapeHtml(t) + '</span>';
        }).join('');
        return '<div class="premium-accent-band" role="presentation"><div class="premium-accent-band__track" aria-hidden="true">' + inner + '</div></div><div class="premium-jagged-edge" aria-hidden="true"></div>';
    }

    function buildSpotlight(cfg, visualFile, alt) {
        var sp = cfg.spotlight;
        if (!sp) return '';
        var statsHtml = '';
        if (sp.stats && sp.stats.length) {
            statsHtml = '<div class="premium-stats-mini">' + sp.stats.map(function (st) {
                return '<div class="premium-stats-mini__item"><span class="premium-stats-mini__value">' + escapeHtml(st.v) + '</span><span class="premium-stats-mini__label">' + escapeHtml(st.l) + '</span></div>';
            }).join('') + '</div>';
        }
        return '<section class="premium-spotlight" data-reveal aria-labelledby="premium-spotlight-title">' +
            '<div class="container premium-spotlight__grid">' +
            '<figure class="premium-spotlight__visual">' +
            '<span class="premium-hud-ring" aria-hidden="true"></span>' +
            '<img src="' + escapeAttr(imgSrc(visualFile)) + '" alt="' + escapeAttr(alt) + '" width="840" height="525" loading="lazy" decoding="async">' +
            '</figure>' +
            '<div class="premium-spotlight__copy">' +
            '<p class="premium-spotlight__eyebrow">' + escapeHtml(sp.eyebrow) + '</p>' +
            '<h2 id="premium-spotlight-title" class="premium-spotlight__title">' + escapeHtml(sp.title) + '</h2>' +
            '<p class="premium-spotlight__lead">' + escapeHtml(sp.lead) + '</p>' +
            statsHtml +
            '</div></div></section>';
    }

    function escapeHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function escapeAttr(s) {
        return escapeHtml(s).replace(/"/g, '&quot;');
    }

    function resolveConfig() {
        var page = document.body.getAttribute('data-page') || '';
        if (page === 'blog-article') {
            var slug = document.body.getAttribute('data-blog-slug') || '';
            var inf = inferVisualFromSlug(slug);
            var titleEl = document.getElementById('blog-article-title');
            var subEl = document.querySelector('.blog-article-hero__subtitle');
            return {
                visual: inf.file,
                alt: inf.alt,
                band: ['PLAYER GUIDE', 'LONGFU88 ASIA', 'INDEPENDENT EDITORIAL', '18+ ONLY'],
                spotlight: {
                    eyebrow: 'Article spotlight',
                    title: titleEl ? titleEl.textContent.trim() : 'LongFu88 Asia guide',
                    lead: subEl ? subEl.textContent.trim() : 'Context to help you decide before you deposit or bet.',
                    stats: null
                }
            };
        }
        return PAGE_CONFIG[page] || {
            visual: 'premium-about',
            alt: 'LongFu88 Asia premium visual',
            band: ['LONGFU88 ASIA', 'CASINO · LIVE · SPORTS', 'INDEPENDENT GUIDE'],
            skipSpotlight: true
        };
    }

    function findAnchor(main) {
        return main.querySelector('.page-byline-strip') ||
            main.querySelector('.blog-article-hero') ||
            main.querySelector('.page-hero') ||
            main.querySelector('.hero--home') ||
            main.querySelector('section');
    }

    function decorateSections(main, visualFile, alt) {
        var sections = main.querySelectorAll('section.section:not(.premium-spotlight):not(.blog-article-hero):not(.showcase-bento):not(.premium-spotlight)');
        sections.forEach(function (sec, i) {
            if (i === 0 || i % 2 !== 1) return;
            var container = sec.querySelector(':scope > .container');
            if (!container || container.querySelector('.premium-section-bleed')) return;
            var bleed = document.createElement('div');
            bleed.className = 'premium-section-bleed';
            bleed.innerHTML = '<img class="premium-section-bleed__img" src="' + escapeAttr(imgSrc(visualFile)) + '" alt="" role="presentation" width="1200" height="180" loading="lazy" decoding="async"><span class="premium-section-bleed__shade" aria-hidden="true"></span>';
            container.insertBefore(bleed, container.firstChild);
        });
    }

    function mount() {
        var main = document.getElementById('main-content');
        if (!main || main.querySelector('.premium-accent-band')) return;

        var cfg = resolveConfig();
        var anchor = findAnchor(main);
        if (!anchor) return;

        var html = buildBand(cfg.band);
        if (!cfg.skipSpotlight) {
            html += buildSpotlight(cfg, cfg.visual, cfg.alt);
        }

        anchor.insertAdjacentHTML('afterend', html);
        decorateSections(main, cfg.visual, cfg.alt);

        document.dispatchEvent(new CustomEvent('lf88-reveal', { detail: { root: main } }));
    }

    function run() {
        mount();
        setTimeout(mount, 400);
    }

    document.addEventListener('lf88-partials-ready', run);
    if (document.readyState !== 'loading') run();
    else document.addEventListener('DOMContentLoaded', run);
})();