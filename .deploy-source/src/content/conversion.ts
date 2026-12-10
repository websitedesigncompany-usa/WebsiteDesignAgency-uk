/**
 * Conversion content.
 *
 * The comparison table is the single most useful thing a nervous buyer can
 * read: it shows what the money buys, compared with the two alternatives they
 * are actually weighing. Every row is a claim we can defend, so the numbers
 * match what the package cards promise.
 */

export interface CompareRow {
  label: string;
  values: (string | boolean)[];
}

export interface CompareOption {
  /** Column heading. */
  name: string;
  /** What this option is. */
  blurb: string;
}

/**
 * The comparison we put in front of a buyer who is deciding whether to use
 * us at all.
 *
 * The subject is the thing being bought ("website design", "a logo") and
 * price renders the money so the numbers stay in the page's currency.
 */
export function buildComparison(opts: {
  subject: string;
  price: (usd: number) => string;
  themLabel?: string;
  themBlurb?: string;
}): { options: CompareOption[]; rows: CompareRow[] } {
  const { subject, price, themLabel = 'DIY template', themBlurb = 'Bought it yourself' } = opts;

  const options: CompareOption[] = [
    { name: 'Website Design Company', blurb: 'Fixed price, written scope, delivered' },
    { name: themLabel, blurb: themBlurb },
    { name: 'Freelancer or small studio', blurb: 'Varies wildly, usually hourly' },
  ];

  const rows: CompareRow[] = [
    { label: 'Cost you can plan for', values: [price(99), 'Low up front, high later', 'Hourly, and it moves'] },
    { label: 'Fixed written price', values: [true, true, false] },
    { label: 'Delivery date agreed before work starts', values: [true, false, false] },
    { label: 'Custom design, not a template resale', values: [true, false, 'Sometimes'] },
    { label: 'Unlimited revisions on the chosen direction', values: [true, 'Your own problem', 'Usually capped'] },
    { label: 'On-page SEO and schema built in', values: [true, false, 'Sold as an extra'] },
    { label: 'CMS so you can edit it yourself', values: [true, 'Often awkward', 'Sometimes'] },
    { label: 'Core Web Vitals budgeted from the start', values: [true, false, 'Rarely'] },
    { label: 'Local law and compliance handled', values: [true, false, 'Your problem'] },
    { label: 'You own everything on final payment', values: [true, true, 'If you pay in full'] },
    { label: 'Support after launch', values: ['30 days included, then a plan', 'None', 'Paid hourly'] },
    { label: 'Who is accountable if it goes wrong', values: ['One team, one written scope', 'Nobody', 'Depends how you ask'] },
  ];

  return { options, rows };
}

/**
 * The reasons-to-choose-us cards, personalised for the market.
 *
 * They are different on a German page than on a Dubai page because the
 * thing that wins the work is different: compliance and precision in one
 * market, bilingual and payment-ready in another.
 */
export function whyUsCards(opts: {
  countryName: string;
  subject: string;
  currency: string;
  /** A market-specific line that replaces the generic first card. */
  marketCard?: { title: string; body: string };
}): { title: string; body: string }[] {
  const { countryName, subject, currency, marketCard } = opts;
  const cards: { title: string; body: string }[] = [];

  if (marketCard) cards.push(marketCard);

  cards.push(
    {
      title: 'One written price, not a meter',
      body: 'You approve a fixed price and a scope before we start. ' +
        currency + ' on the invoice, the same figure whether the project takes nine days or nine weeks — and no hourly surprises at the end.',
    },
    {
      title: 'Delivery in days, not quarters',
      body: 'Most ' + subject + ' projects ship in 5 to 21 business days. We tell you the date in the scope and we hold it, because a predictable schedule is usually worth more than a cheaper quote.',
    },
    {
      title: 'Unlimited revisions',
      body: 'We work in structured review rounds so feedback lands in one pass rather than trickling in for weeks. You keep asking for changes until the direction is right — no hourly argument about it.',
    },
    {
      title: 'SEO and schema in the build',
      body: 'Technical SEO, structured data, sitemaps and Core Web Vitals are part of the build, not an upsell in month two. The site is findable the day it goes live.',
    },
    {
      title: 'You own everything',
      body: 'Design, code, content and domain transfer to you on final payment, with the source files and a documented handover call. No lock-in, no hostage hosting.',
    },
    {
      title: 'Built for ' + countryName + ' specifically',
      body: 'Local law, local search behaviour, local payment methods and the currency you actually budget in. Not US content with a different place name on it.',
    },
  );

  return cards.slice(0, 6);
}
