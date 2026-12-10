/**
 * Market- and sector-aware package personalisation.
 *
 * A package card that says the same thing in Frankfurt as it does in Dubai
 * is decoration. These helpers attach the facts that actually change what a
 * buyer in that market is buying — the law they have to satisfy, the way they
 * pay, the currency the invoice is written in — so the pricing section on
 * every page reads as though it was written for that page.
 */

import { Country } from '../data/regions.js';
import { localContext } from '../data/local-context.js';
import { Industry } from '../data/industries.js';
import { FamilyKey } from '../data/package-families.js';
import { Package } from '../data/package-types.js';

type RegionGroup = 'eu' | 'gcc' | 'apac' | 'africa' | 'americas' | 'oceania';

const REGION_GROUPS: Record<string, RegionGroup> = {
  // Europe and the UK — GDPR territory.
  GB: 'eu', DE: 'eu', FR: 'eu', ES: 'eu', IT: 'eu', NL: 'eu', PL: 'eu', SE: 'eu',
  IE: 'eu', PT: 'eu', BE: 'eu', AT: 'eu', DK: 'eu', FI: 'eu', CZ: 'eu', RO: 'eu',
  GR: 'eu', HU: 'eu', HR: 'eu', IS: 'eu', EE: 'eu', LV: 'eu', LT: 'eu', SK: 'eu',
  SI: 'eu', BG: 'eu', CY: 'eu', MT: 'eu',
  // Gulf — Arabic and English side by side.
  AE: 'gcc', SA: 'gcc', QA: 'gcc', BH: 'gcc', KW: 'gcc', OM: 'gcc', IQ: 'gcc',
  JO: 'gcc', LB: 'gcc',
  // Asia-Pacific — mobile-first and local wallets.
  IN: 'apac', PK: 'apac', BD: 'apac', SG: 'apac', MY: 'apac', ID: 'apac',
  PH: 'apac', NP: 'apac', LK: 'apac', KH: 'apac', KZ: 'apac', UZ: 'apac',
  HK: 'apac', TW: 'apac',
  // Africa — mobile data, local wallets, WhatsApp.
  NG: 'africa', ZA: 'africa', KE: 'africa', GH: 'africa', TZ: 'africa',
  UG: 'africa', ET: 'africa', EG: 'africa', MA: 'africa', DZ: 'africa',
  TN: 'africa', MZ: 'africa', RW: 'africa', BW: 'africa',
  // The Americas.
  US: 'americas', CA: 'americas', MX: 'americas', BR: 'americas', AR: 'americas',
  CO: 'americas', CL: 'americas', PE: 'americas', CR: 'americas', PA: 'americas',
  DO: 'americas', EC: 'americas', UY: 'americas', PY: 'americas', VE: 'americas',
  BO: 'americas', JM: 'americas', TT: 'americas',
  // Oceania.
  AU: 'oceania', NZ: 'oceania',
};

function regionOf(country: Country): RegionGroup {
  return REGION_GROUPS[country.code] ?? 'americas';
}

/**
 * The market bullet that matters most for a given family of work.
 *
 * One bullet, chosen by region — because the difference between a Dubai
 * build and a Manchester build is not a swapped place name, it is a different
 * set of obligations and a different way of paying.
 */
function primaryBullet(country: Country, family: FamilyKey): string {
  const ctx = localContext(country.code);
  const g = regionOf(country);

  switch (family) {
    case 'seo':
      if (g === 'eu') return `Google Business Profile and citation work for ${country.name}, with GDPR-safe analytics so no consent banner quietly ruins your reporting.`;
      if (g === 'gcc') return `Arabic and English keyword sets tracked separately, with local map-pack coverage for ${country.name}.`;
      if (g === 'apac') return `Local search and map-pack work measured on the devices your ${country.name} customers actually use, not a US device profile.`;
      if (g === 'africa') return `Local search work built around the directories and map providers people in ${country.name} actually search.`;
      return `Local SEO and map-pack coverage for ${country.name}, including review generation and citation cleanup.`;

    case 'app':
      return `Payments wired for ${ctx.payments}, with ${ctx.taxLabel} at ${ctx.taxRate} calculated correctly at checkout.`;

    case 'logo':
      return `Trademark screening note on the shortlisted names for ${country.name}, and artwork prepared to local print specification.`;

    case 'branding':
      return `Identity artwork prepared for ${country.name} print and digital specifications, with ${ctx.naming} conventions reflected in the type system.`;

    case 'creative':
      return `Optimised for the devices and network conditions used in ${country.name}, tested on real hardware rather than a studio connection.`;

    case 'care':
      return `Hosting in-region, support that works ${country.name} business hours, and ${ctx.payments} billing on the invoice.`;

    case 'content':
      return `Copy written in ${country.language} with ${country.name} spelling, date format (${ctx.dateFormat}) and local references — not translated US source text.`;

    case 'social':
      return `Content calendar built around ${country.name}'s peak engagement windows, and a team that understands the platforms your customers use there.`;

    case 'video':
      return `Subtitles and captions localised for ${country.name}, with a ${country.name} voice-over recorded on request.`;

    case 'growth':
      return `Measurement configured for ${country.name} data rules — ${ctx.taxLabel} at ${ctx.taxRate} shows up correctly in revenue reporting.`;

    case 'security':
      return `Assessed against ${country.name} data-protection expectations, with ${ctx.idLabel} requirements written into the remediation plan.`;

    case 'ecommerce':
      if (g === 'gcc') return `Bilingual Arabic and English storefront with right-to-left layout, and ${ctx.payments} wired into the checkout.`;
      if (g === 'eu') return `GDPR cookie consent, EU consumer-law compliant pricing and withdrawal terms, and ${ctx.payments} at checkout.`;
      if (g === 'apac') return `Storefront built mobile-first for ${ctx.payments} checkout, with page weight tuned for mobile data.`;
      if (g === 'africa') return `Storefront sized for a 3G connection, with ${ctx.payments} and WhatsApp order enquiries wired in.`;
      return `Checkout configured for ${ctx.payments}, with ${ctx.taxLabel} at ${ctx.taxRate} calculated per destination.`;

    default:
      if (g === 'eu') return `GDPR cookie consent, a privacy policy written for ${country.name} law, and a WCAG 2.2 AA accessibility pass.`;
      if (g === 'gcc') return `Bilingual Arabic and English build with right-to-left layout, and ${ctx.payments} wired in where it matters.`;
      if (g === 'apac') return `Built mobile-first for ${ctx.payments} checkout, with the page weight tuned for mobile data.`;
      if (g === 'africa') return `Mobile-first build sized for a 3G connection, with ${ctx.payments} checkout and WhatsApp contact wired in.`;
      if (g === 'oceania') return `Local SEO foundations for ${country.name} — Google Business Profile, local schema and NAP consistency on every page.`;
      return `Local SEO foundations for ${country.name} — Google Business Profile, local schema and NAP consistency on every page.`;
  }
}

/**
 * The market-fact bullet. Every package in every market states the currency
 * it is quoted in and the identifier the buyer will need on the paperwork.
 */
function moneyBullet(country: Country, family: FamilyKey, city?: { name: string }): string {
  const ctx = localContext(country.code);
  const where = city ? ` in ${city.name}` : '';
  if (family === 'care' || family === 'social') {
    return `Billed monthly in ${country.currency} — ${ctx.payments} accepted, and ${ctx.taxLabel} at ${ctx.taxRate} shown on the invoice.`;
  }
  return `Quoted in ${country.currency}${where}, with ${ctx.taxLabel} at ${ctx.taxRate} where it applies, and your ${ctx.idLabel} shown on the paperwork. The price is held for 30 days.`;
}

/**
 * The sector bullet. A restaurant and a law firm do not need the same site,
 * so the package says so.
 */
function sectorBullet(industry: Industry | undefined, family: FamilyKey): string | undefined {
  if (!industry) return undefined;
  switch (family) {
    case 'seo':
      return `Built around ${industry.buyingTrigger.toLowerCase()} — the metric that actually moves your ${industry.metric.toLowerCase()}.`;
    case 'website':
    case 'ecommerce':
      return `Scoped for ${industry.name.toLowerCase()} buyers, so the pages, proof and calls to action match what that sector actually compares on.`;
    case 'content':
      return `Editorial angle and examples drawn from ${industry.name.toLowerCase()}, so it reads like someone who knows your sector.`;
    case 'logo':
    case 'branding':
      return `Identity work informed by how ${industry.name.toLowerCase()} buyers judge credibility — the objection we hear most in this sector is "${industry.objection}".`;
    case 'app':
      return `Requirements framed around ${industry.name.toLowerCase()} workflows rather than a generic dashboard no one in your team would use.`;
    case 'social':
      return `Campaign angles tested against ${industry.name.toLowerCase()} buying behaviour, not the same post with a different filter.`;
    case 'growth':
      return `Tests prioritised against ${industry.buyingTrigger.toLowerCase()}, and the objection we hear most — "${industry.objection}" — treated as a conversion problem.`;
    case 'video':
      return `Story structure built for ${industry.name.toLowerCase()} buyers, with the objection "${industry.objection}" answered on screen.`;
    default:
      return undefined;
  }
}

export interface LocaliseContext {
  country: Country;
  family: FamilyKey;
  industry?: Industry;
  /** City scope, when the page is a city page. */
  city?: { name: string; longName?: string };
  /** Extra bullets appended to the entry package only. */
  extra?: string[];
}

/**
 * Attach the market and sector bullets to a package list.
 *
 * Each tier gets a different pair so the cards are not three copies of the
 * same sentence, and the entry tier carries the extra context that answers
 * "what does this actually cost me here".
 */
export function localisePackages(pkgs: Package[], ctx: LocaliseContext): Package[] {
  const { country, family, industry, extra, city } = ctx;
  if (!pkgs.length) return pkgs;

  const primary = primaryBullet(country, family);
  const money = moneyBullet(country, family, city);
  const sector = sectorBullet(industry, family);

  return pkgs.map((p, i) => {
    // Rotate the bullets so no two cards read identically. Six cards, three
    // bullets, six different pairings.
    const pool = sector ? [primary, money, sector] : [primary, money];
    const bullets: string[] = [pool[i % pool.length]];
    if (pool.length > 1) bullets.push(pool[(i + 1) % pool.length]);
    if (i === 0 && extra?.length) bullets.push(...extra);

    const features = [...p.features];
    // "Everything in X, plus:" is the first line of the upper tiers; the
    // market bullets belong underneath it, so insert after it.
    const at = features[0]?.startsWith('Everything in') ? 1 : features.length;
    features.splice(at, 0, ...bullets);

    const suited =
      i === 0
        ? `${p.suited} Priced in ${country.currency} for ${city ? city.name : country.longName} businesses.`
        : p.suited;

    return { ...p, features, suited };
  });
}

/** The packages a sector should see: the ones its own services sell. */
export function packagesForIndustry(
  pkgs: Package[],
  country: Country,
  industry: Industry,
  family: FamilyKey,
): Package[] {
  return localisePackages(pkgs, { country, family, industry });
}
