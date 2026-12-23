// Estimate pages, one per trade. Every price range here is a national figure from a named,
// linked source. Nothing is a Sioux Falls survey, and the page says so next to every number.
// Add a trade by adding an entry; the page, routing and guide links pick it up on their own.

export interface Source { name: string; url: string; note: string }
export interface Choice { id: string; label: string; hint?: string; low?: number; high?: number; source?: string }
export interface Faq { q: string; a: string }
export interface Section { heading: string; body: string[] }
export interface Trade {
  slug: string;              // URL: /estimates/<slug>
  category: string;          // Sioux Falls Go category id, used for routing and guide links
  keyword: string;           // one keyword per page
  title: string;             // SEO title, under 60 characters
  description: string;       // meta description, 120 to 154 characters
  h1: string;
  lede: string;
  where: { question: string; choices: Choice[] };
  symptom: { question: string; choices: (Choice & { forces?: string; camera?: boolean })[] };
  when: { question: string; choices: Choice[] };
  extra?: { id: string; label: string; low: number; high: number; source: string };
  sources: Record<string, Source>;
  sections: Section[];
  faqs: Faq[];
}

export const TRADES: Trade[] = [
  {
    slug: 'drain-cleaning',
    category: 'drain-cleaning',
    keyword: 'drain cleaning estimate Sioux Falls',
    title: 'Drain Cleaning Estimate in Sioux Falls',
    description: 'Get a free drain cleaning estimate for your Sioux Falls home in about a minute, then a high-rated local pro follows up to confirm your price.',
    h1: 'Drain cleaning estimate for your Sioux Falls home',
    lede: 'Tell us which drain is giving you trouble and what it is doing. You get a typical price range right away, and a high-rated local pro follows up to confirm it or give you a more accurate number for your situation.',
    where: {
      question: 'Which drain is the problem?',
      choices: [
        { id: 'kitchen', label: 'Kitchen sink', low: 100, high: 225, source: 'thumbtack' },
        { id: 'bath', label: 'Bathroom sink, tub or shower', low: 150, high: 225, source: 'thumbtack' },
        { id: 'toilet', label: 'Toilet', low: 110, high: 275, source: 'thumbtack' },
        { id: 'laundry', label: 'Laundry drain', low: 150, high: 215, source: 'thumbtack' },
        { id: 'floor', label: 'Basement floor drain', hint: 'Priced as a typical drain call', low: 147, high: 344, source: 'homeadvisor' },
        { id: 'main', label: 'Main sewer line', hint: 'Several drains backing up at once', low: 150, high: 500, source: 'homeguide' },
      ],
    },
    symptom: {
      question: 'What is it doing?',
      choices: [
        { id: 'slow', label: 'Draining slowly' },
        { id: 'clogged', label: 'Not draining at all' },
        { id: 'many', label: 'Backing up in more than one drain', forces: 'main', hint: 'This usually points to the main line' },
        { id: 'again', label: 'Keeps coming back', camera: true, hint: 'A camera look is often worth it' },
      ],
    },
    when: {
      question: 'How soon do you need someone?',
      choices: [
        { id: 'week', label: 'This week' },
        { id: 'today', label: 'Today' },
        { id: 'after', label: 'After hours or the weekend', hint: 'Usually costs more, ask before they come' },
      ],
    },
    extra: { id: 'camera', label: 'Add a camera inspection', low: 290, high: 640, source: 'thumbtack' },
    sources: {
      thumbtack: { name: 'Thumbtack, drain cleaning cost', url: 'https://www.thumbtack.com/p/drain-cleaning-cost', note: 'National average ranges by drain, and camera inspection cost' },
      homeadvisor: { name: 'HomeAdvisor, cost to snake a drain', url: 'https://homeadvisor.com/cost/plumbing/repair-a-clogged-drain', note: 'Typical national range from reported project costs' },
      homeguide: { name: 'HomeGuide, cost to unclog or snake a drain', url: 'https://www.homeguide.com/costs/cost-to-unclog-snake-a-drain', note: 'Main line snaking and service call charges' },
      angi: { name: 'Angi, drain cleaning cost', url: 'https://match.angi.com/cost/plumbing/repair-a-clogged-drain', note: 'Snaking compared with hydro jetting' },
    },
    sections: [
      {
        heading: 'What actually sets the price',
        body: [
          'The drain itself matters less than how hard it is to reach the clog. A kitchen sink with a clog a few feet down is a short visit. A main line that has to be reached through a cleanout in a finished basement takes longer and needs bigger equipment.',
          'The method is the next big piece. Angi puts snaking a drain at about $150 to $350 nationally and hydro jetting at about $350 to $600. HomeGuide lists a separate service call or trip charge of $70 to $200 at some companies, so ask whether that is included in the price you are quoted.',
          'Timing is the last piece. Nights, weekends and holidays usually cost more. A good company will tell you the after-hours price on the phone before anyone drives over.',
        ],
      },
      {
        heading: 'Snake or hydro jet, which one you need',
        body: [
          'A snake, also called an auger, breaks through a clog so water can move again. It is the right first step for most sink, tub and toilet clogs.',
          'Hydro jetting scours the inside of the pipe with high-pressure water. It is used for grease, heavy buildup and roots in a main line, and when a drain keeps clogging after being snaked. It costs more, so it should come with a reason, ideally something the pro can show you.',
          'Hard water is part of the story here. City of Sioux Falls water reports put it at about 10 to 15 grains per gallon, and that mineral content leaves scale inside pipes and fixtures over the years.',
        ],
      },
      {
        heading: 'When a camera inspection pays for itself',
        body: [
          'If the same drain clogs again within months, or several drains back up at once, a camera inspection shows what is going on instead of guessing. Thumbtack puts the national cost at about $290 to $640.',
          'It is worth it when it decides something big, like whether a main line needs cleaning or repair. Ask to watch the footage or get a copy. If someone recommends digging up or replacing pipe, the footage is how you check that the problem is real.',
        ],
      },
      {
        heading: 'Red flags in a drain quote',
        body: [
          'No price until the work is done. You should hear a price, or a clear range, before work starts.',
          'A jump straight to pipe replacement without showing you camera footage.',
          'A low phone price that grows once the truck is in your driveway. Ask what is included: the trip charge, the method, and whether a camera look costs extra.',
        ],
      },
    ],
    faqs: [
      { q: 'How much does drain cleaning cost in Sioux Falls?', a: 'We have not surveyed Sioux Falls prices, so the ranges on this page are national figures from HomeAdvisor, Thumbtack, HomeGuide and Angi. HomeAdvisor puts the typical national range at about $147 to $344. Send your details above and a high-rated local pro will confirm the price for your drain.' },
      { q: 'Is a main sewer line clog more expensive than a sink clog?', a: 'Usually, yes. HomeGuide lists snaking a main line at about $150 to $500 nationally, compared with about $100 to $275 for a single sink, tub or toilet. If more than one drain is backing up, the clog is likely in the main line.' },
      { q: 'Do I need hydro jetting or will a snake work?', a: 'Most single-fixture clogs clear with a snake. Hydro jetting is for grease, heavy buildup or roots, often in a main line, and for drains that keep clogging. Ask the pro why they recommend jetting and what they saw.' },
      { q: 'What happens after I send my details?', a: 'A high-rated local drain professional listed on Sioux Falls Go gets your request and follows up by phone to confirm the estimate or give you a more accurate one. Nothing is booked until you agree to it.' },
      { q: 'Will an after-hours call cost more?', a: 'Usually. Nights, weekends and holidays often carry a higher rate. Ask for the after-hours price on the phone before anyone comes out, and get it in writing if you can.' },
    ],
  },
];

export const tradeBySlug = (slug: string) => TRADES.find((t) => t.slug === slug);
export const tradeForCategory = (category: string) => TRADES.find((t) => t.category === category);
