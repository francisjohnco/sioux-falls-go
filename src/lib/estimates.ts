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
  bars: { label: string; low: number; high: number; source: string }[];
  fact?: { big: string; small: string; body: string; source: { name: string; url: string } };
  flags: { title: string; body: string }[];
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
        { id: 'again', label: 'Keeps coming back', hint: 'Mention this when they call' },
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
    sources: {
      thumbtack: { name: 'Thumbtack, drain cleaning cost', url: 'https://www.thumbtack.com/p/drain-cleaning-cost', note: 'National average ranges by drain' },
      homeadvisor: { name: 'HomeAdvisor, cost to snake a drain', url: 'https://homeadvisor.com/cost/plumbing/repair-a-clogged-drain', note: 'Typical national range from reported project costs' },
      homeguide: { name: 'HomeGuide, cost to unclog or snake a drain', url: 'https://www.homeguide.com/costs/cost-to-unclog-snake-a-drain', note: 'Main line snaking and service call charges' },
      angi: { name: 'Angi, drain cleaning cost', url: 'https://match.angi.com/cost/plumbing/repair-a-clogged-drain', note: 'National range for snaking a drain' },
    },
    sections: [
      {
        heading: 'What actually sets the price',
        body: [
          'The drain itself matters less than how hard it is to reach the clog. A kitchen sink with a clog a few feet down is a short visit. A main line that has to be reached through a cleanout in a finished basement takes longer and needs bigger equipment.',
          'Angi puts snaking a drain at about $150 to $350 nationally. HomeGuide lists a separate service call or trip charge of $70 to $200 at some companies, so ask whether that is included in the price you are quoted.',
          'Timing is the last piece. Nights, weekends and holidays usually cost more. A good company will tell you the after-hours price on the phone before anyone drives over.',
        ],
      },
      {
        heading: 'One sink or the main line, which one you have',
        body: [
          'A clog in one sink, tub or toilet usually sits close to that fixture. A drain snake, also called an auger, breaks through it so water can move again.',
          'When more than one drain backs up at once, or water comes up in a basement floor drain when you flush or run the washer, the clog is usually in the main line that carries everything out of the house. That job takes longer and bigger equipment, so it costs more.',
          'Say which one you are seeing when you call. It helps them bring the right equipment the first time.',
        ],
      },
    ],
    bars: [
      { label: 'Snaking a drain', low: 150, high: 350, source: 'angi' },
      { label: 'Snaking a main line', low: 150, high: 500, source: 'homeguide' },
      { label: 'Trip charge some companies add', low: 70, high: 200, source: 'homeguide' },
    ],
    fact: {
      big: '10 to 15',
      small: 'grains per gallon',
      body: 'That is how hard Sioux Falls water runs, going by City water reports. Those minerals leave scale inside pipes and fixtures over the years, and scale gives soap, grease and hair something to grab onto.',
      source: { name: 'City of Sioux Falls water quality report', url: 'https://www.siouxfalls.gov/files/assets/public/v/1/planning-and-development/utility/water/finished_water_quality_2020.pdf' },
    },
    flags: [
      { title: 'No price until the work is done', body: 'You should hear a price, or a clear range, before anyone starts.' },
      { title: 'A jump straight to new pipe', body: 'Replacement should come with an explanation of what they found and why a cleaning will not fix it.' },
      { title: 'A phone price that grows in your driveway', body: 'Ask what is included: the trip charge, the method, and anything that would cost extra.' },
    ],
    faqs: [
      { q: 'How much does drain cleaning cost in Sioux Falls?', a: 'We have not surveyed Sioux Falls prices, so the ranges on this page are national figures from HomeAdvisor, Thumbtack, HomeGuide and Angi. HomeAdvisor puts the typical national range at about $147 to $344. Send your details above and a high-rated local pro will confirm the price for your drain.' },
      { q: 'Is a main sewer line clog more expensive than a sink clog?', a: 'Usually, yes. HomeGuide lists snaking a main line at about $150 to $500 nationally, compared with about $100 to $275 for a single sink, tub or toilet. If more than one drain is backing up, the clog is likely in the main line.' },
      { q: 'How can I tell if the clog is in the main line?', a: 'When more than one drain backs up at once, or water comes up in a basement floor drain or tub when you flush or run the washer, the clog is usually in the main line instead of one fixture. Mention that when you call so they bring the right equipment.' },
      { q: 'What happens after I send my details?', a: 'A high-rated local drain professional listed on Sioux Falls Go gets your request and follows up by phone to confirm the estimate or give you a more accurate one. Nothing is booked until you agree to it.' },
      { q: 'Will an after-hours call cost more?', a: 'Usually. Nights, weekends and holidays often carry a higher rate. Ask for the after-hours price on the phone before anyone comes out, and get it in writing if you can.' },
    ],
  },
];

export const tradeBySlug = (slug: string) => TRADES.find((t) => t.slug === slug);
export const tradeForCategory = (category: string) => TRADES.find((t) => t.category === category);
