'use strict';

/**
 * Phrase → on-site hub paths for contextual internal linking (longest phrases first per hub).
 */
const STATIC_HUB_LINKS = [
  {
    href: '/responsible-gambling',
    title: 'Responsible gambling tools and helplines',
    phrases: ['responsible gambling', 'safer play habits', 'self-exclusion', 'deposit limits'],
  },
  {
    href: '/licensing',
    title: 'Licensing, RNG testing, and trust framework',
    phrases: ['fair gaming standards', 'gaming licence', 'independent testing', 'RNG technology', 'eCOGRA', 'iTech Labs'],
  },
  {
    href: '/payments',
    title: 'Deposits, withdrawals, and payment methods',
    phrases: ['withdrawal process', 'withdrawals on', 'payment methods', 'digital payment', 'KYC verification', 'deposit and withdraw'],
  },
  {
    href: '/promotions',
    title: 'Bonuses, welcome offer, and VIP programme',
    phrases: ['welcome bonus', 'reward campaigns', 'seasonal promotions', 'cashback', 'member privileges', 'VIP programme'],
  },
  {
    href: '/sports-betting',
    title: 'Sportsbook and Asian handicap guide',
    phrases: ['Asian handicap', 'sports betting', 'sports markets', 'in-play betting', 'esports betting'],
  },
  {
    href: '/live-casino',
    title: 'Live casino tables and house edge',
    phrases: ['live dealer experience', 'live baccarat', 'live casino', 'table games offered', 'Evolution Gaming'],
  },
  {
    href: '/help',
    title: 'Help centre — login and account fixes',
    phrases: ['login problems', 'login issue', 'help centre', 'account verification'],
  },
  {
    href: '/about',
    title: 'About longfu88asia.com and editorial standards',
    phrases: ['editorial standards', 'independent guide', 'longfu88asia.com'],
  },
  {
    href: '/longfu88-malaysia',
    title: 'LongFu88 Malaysia regional guide',
    phrases: ['LongFu88 Malaysia', 'players in Malaysia'],
  },
  {
    href: '/longfu88-vietnam',
    title: 'LongFu88 Vietnam regional guide',
    phrases: ['LongFu88 Vietnam', 'Vietnam players'],
  },
  {
    href: '/longfu88-indonesia',
    title: 'LongFu88 Indonesia regional guide',
    phrases: ['LongFu88 Indonesia', 'Indonesia players'],
  },
  {
    href: '/',
    title: 'LongFu88 review — homepage guide',
    phrases: ['LongFu88 review', 'complete platform guide'],
  },
  {
    href: '/blog',
    title: 'All player guides and blog articles',
    phrases: ['player guides', 'browse all guides'],
  },
];

/** Flatten to phrase entries sorted by phrase length desc */
function staticPhraseEntries() {
  const out = [];
  for (const hub of STATIC_HUB_LINKS) {
    for (const phrase of hub.phrases) {
      out.push({ phrase, href: hub.href, title: hub.title, kind: 'static' });
    }
  }
  return out.sort((a, b) => b.phrase.length - a.phrase.length);
}

const EEAT_EXTERNAL_LINKS = [
  { href: 'https://www.ecogra.org', label: 'eCOGRA — game fairness certification' },
  { href: 'https://www.itechlabs.com', label: 'iTech Labs — RNG testing' },
  { href: 'https://www.mga.org.mt', label: 'Malta Gaming Authority' },
  { href: 'https://www.gamblingcommission.gov.uk', label: 'UK Gambling Commission' },
  { href: 'https://www.begambleaware.org', label: 'BeGambleAware' },
  { href: 'https://www.gamcare.org.uk', label: 'GamCare' },
  { href: 'https://www.gamblingtherapy.org', label: 'Gambling Therapy' },
];

module.exports = { STATIC_HUB_LINKS, staticPhraseEntries, EEAT_EXTERNAL_LINKS };