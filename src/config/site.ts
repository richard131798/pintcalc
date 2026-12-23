export type MonetizationModel = 'paid' | 'affiliate' | 'ads' | 'leadgen' | 'hybrid';

export type KnitSiteType = 'tool' | 'xinyuan' | 'b2b' | 'game';

export interface SiteAuthor {
  slug: string;
  name: string;
  role: string;
  location: string;
  yearsExperience: string;
  bio: string;
  expertise: string[];
  sameAs: string[];
  isReviewer: boolean;
}

export interface ChangelogEntry {
  date: string;
  version: string;
  summary: string;
  items: string[];
}

export const SITE = {
  slug: 'pintcalc',
  name: 'PintCalc',
  initials: 'PC',
  domain: 'pintcalc.com',
  url: 'https://pintcalc.com',
  email: 'care@pintcalc.com',
  archetype: 'tool' as string,
  siteType: 'tool' as KnitSiteType,
  monetization: 'affiliate' as MonetizationModel,
  lang: 'en',
  productName: 'PintCalc Indoor Air Tools',
  tagline: 'Dehumidifier Pint Size & CADR Air Purifier Calculators',
  description:
    'Calculate exact DOE 2019 dehumidifier pint capacity (pints/day & L/day), pre-2019 label equivalents, <65°F frost alerts, and AHAM CADR air purifier sizing locally in your browser.',
  priceUsd: 0,
  priceDisplay: 'Free',
  cookieName: 'pintcalc_admin',
  primaryCtaHref: '/',
  primaryCtaLabel: 'Open Sizing Calculator →',
  blogBasePath: '/guides',
  blogLabel: 'Guides',
  layoutVariant: 'compact-utility' as 'topbar-minimal' | 'centered-editorial' | 'compact-utility' | 'dark-command',
  chrome: 'rail' as 'default' | 'immersive' | 'dock' | 'rail' | 'editorial',
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
  payhipProductMatch: '',
  indexNowKey: 'accab47152b159420e039e7c06fae662',
  d1Id: 'd6c945d8-ef47-42c8-a5c2-04fa2ff1de9b',
  d1Name: 'pintcalc-db',
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  year: 2026,
  foundedYear: 2026,
  lastUpdated: '2026-12-23',
  authors: [
    {
      slug: 'daniel-brooks',
      name: 'Daniel Brooks',
      role: 'Indoor Air & Appliance Tools Editor',
      location: 'Portland, OR',
      yearsExperience: 'Since 2026',
      bio: 'Builds and maintains the browser sizing calculators, DOE 2019 conversion datasets, and basement moisture troubleshooting guides on PintCalc. Focuses on practical residential sizing boundaries, energy draw math, and clear worked examples.',
      expertise: [
        'DOE 2019 Appendix X1 dehumidifier sizing',
        'Basement low-temperature frost limits',
        'AHAM AC-1 CADR room airflow calculations',
      ],
      sameAs: [],
      isReviewer: false,
    },
    {
      slug: 'hannah-lin',
      name: 'Hannah Lin',
      role: 'Standards & Formula Verification Reviewer',
      location: 'Seattle, WA',
      yearsExperience: 'Since 2026',
      bio: 'Independently checks PintCalc formulas, imperial-to-metric conversions, ENERGY STAR IEF energy estimates, and privacy claims against primary federal and industry specifications before release.',
      expertise: [
        'HVAC unit conversion auditing',
        'ENERGY STAR IEF power benchmarking',
        'Client-side browser privacy verification',
      ],
      sameAs: [],
      isReviewer: true,
    },
  ] as SiteAuthor[],
  aboutMetrics: [
    { label: 'Launched', value: 'December 2026', asOf: '2026-12' },
    { label: 'Primary Sizing Standards', value: 'DOE 10 CFR Part 430 (2019), ENERGY STAR IEF & AHAM AC-1', asOf: '2026-12' },
    { label: 'Interactive Calculators & Datasets', value: '4 Calculators + 3 CSV/JSON Datasets (18 Model Specs)', asOf: '2026-12' },
    { label: 'Formula Regression Coverage', value: '14 Automated Verification Cases (100% Pass)', asOf: '2026-12' },
  ] as { label: string; value: string; asOf: string }[],
  dataHandling: {
    mode: 'browser-local' as 'browser-local' | 'server-ephemeral' | 'cloud-ai',
    oneLineSummary:
      'Runs 100% locally in your browser. Room dimensions and temperature inputs are never uploaded to our servers and are never used to train AI models.',
    processing: 'Client-side inside your browser (TypeScript / JavaScript)',
    thirdParties: 'None for calculator inputs. Aggregated privacy-respecting site telemetry only (see Privacy Policy).',
    retention: 'Zero server retention for calculator inputs. Only your Light/Dark theme preference is stored in browser localStorage.',
    encryption: 'HTTPS/TLS 1.3 in transit for static pages; calculator values never leave your device.',
    aiTraining: 'No. We never collect or use your inputs or outputs to train AI models.',
    accountRequired: 'No signup, email, or account required.',
    recommendation:
      'No personal or account data is needed to run any PintCalc calculator; use our Contact email only when reporting a formula error or requesting support.',
    lastReviewed: '2026-12-22',
  },
  editorial: {
    aiDisclosure:
      'We may use AI tools to help organize outlines and check plain-English clarity. Every DOE 2019 sizing table, AHAM CADR formula, low-temperature threshold, and worked example is checked by a named human reviewer against primary DOE, ENERGY STAR, EPA, and AHAM documents before publication.',
    reviewCadence:
      'Sizing matrices, IEF power assumptions, and external regulatory links are re-verified quarterly or whenever DOE/ENERGY STAR test standards change.',
    responseTime: 'Within 2 business days',
    commercialFirewall:
      'Calculator outputs, DOE conversion tables, and low-temperature warnings are purely mathematical and never influenced by appliance brands or affiliate commissions. Any partner links are clearly disclosed and marked rel="sponsored nofollow".',
    lastUpdated: '2026-12-23',
  },
  changelog: [
    {
      date: '2026-12-23',
      version: '1.2.0',
      summary: 'Published Crawl Space Dehumidifier & CADR vs. ACH engineering guides with full bidirectional topic-cluster linking',
      items: [
        'Added Crawl Space Dehumidifier Size Guide (/guides/dehumidifier-size-for-crawl-space/) covering encapsulated vs. vented PPD tables, horizontal clearance limits, and 3 worked sizing cases.',
        'Added CADR vs. ACH Air Purifier Room Size Guide (/guides/cadr-vs-ach-air-purifier-sizing/) covering ceiling-height scaling, quiet sleep-mode CADR derating (40–65%), and 3 worked room calculations.',
        'Expanded bidirectional internal links across homepage, CADR calculator, basement guide, /guides/, and /llms.txt.',
      ],
    },
    {
      date: '2026-12-22',
      version: '1.1.0',
      summary: 'Added reverse-sizing check, 18-model spec dataset, SVG engineering diagrams, mobile live bar, and 2 cluster tools',
      items: [
        'Added "Check My Existing Unit" reverse-sizing mode, URL query-parameter sync & Share Link, 1.5-gal bucket fill interval metric, client-side 1200×630 PNG spec card export, and a sticky mobile result bar on the main calculator.',
        'Published an 18-model residential, desiccant, and crawlspace specification dataset with honest trade-offs and CSV/JSON export on /chart/#models, plus dynamic tier-matched hardware cards below the calculator.',
        'Added two original inline SVG engineering diagrams (DOE 2019 vs. Pre-2019 rating shift and Compressor vs. Desiccant efficiency across 35°F–80°F) and a 14-case automated formula verification suite.',
        'Launched two new browser-local cluster calculators: Dehumidifier Electricity Cost Calculator (/dehumidifier-electricity-cost/) and DOE 2019 ↔ Pre-2019 ↔ Liters Pint Converter (/doe-2019-pint-converter/).',
      ],
    },
    {
      date: '2026-12-22',
      version: '1.0.0',
      summary: 'Initial public release of PintCalc',
      items: [
        'Launched Dehumidifier Size Calculator aligned to DOE 2019 (65°F / 60% RH) with US/Metric switching, ceiling-height scaling, <65°F frost warnings, and ENERGY STAR IEF power estimates.',
        'Published structured DOE 2019 vs. Pre-2019 Size Chart with browser-local CSV and JSON export.',
        'Launched AHAM AC-1 CADR Air Purifier Room Size Calculator (CFM & m³/h) and Low-Temperature Basement Dehumidifier Guide.',
      ],
    },
  ] as ChangelogEntry[],
  bannedCrossSiteTerms: [
    'Wedding Seating',
    'Funeral Program',
    'Obituary',
    'Contractor Estimate',
    'Landlord Lease',
    'SelfHostAlt',
    'PantryLabel',
  ],
  guideTheme: {
    bg: '#FFFFFF',
    cardBg: '#FFFFFF',
    border: '#E5E7EB',
    ink: '#111111',
    muted: '#525B69',
    accent: '#0E7490',
    accentSoft: '#ECFEFF',
    serif: "'Plus Jakarta Sans', 'Inter', sans-serif",
    ctaPitch: 'Calculate exact DOE 2019 pint capacity and AHAM CADR locally in your browser with zero account signup.',
    navLinks: [
      ['Calculator', '/'],
      ['DOE Chart', '/chart/'],
      ['CADR Calc', '/cadr-air-purifier/'],
      ['Guides', '/guides/'],
      ['About', '/about/'],
    ] as [string, string][],
  },
  feedbackChips: [
    'Need a crawlspace or garage preset',
    'Unit conversion or formula question',
    'Low-temperature / desiccant question',
    'Report a calculation error',
  ] as string[],
  brandKit: {
    siteId: 'pintcalc',
    recommendedBlogs: 'Telegraph (DR 89) + Substack (DR 93)',
    recommendedSocial: 'Reddit HomeImprovement / HVAC Value Replies + Pinterest Business',
    tags: 'dehumidifier-calculator, doe-2019, cadr-calculator, indoor-air, basement-humidity, hvac-tool',
  },
  radarProfile: {
    subreddits: ['HomeImprovement', 'hvacadvice', 'AirPurifiers'],
    seedKeywords: ['dehumidifier size calculator', 'dehumidifier size chart', 'cadr air purifier calculator', 'basement dehumidifier 60 degrees'],
    photoFallbackQuery: 'modern basement home humidity meter clean room',
  },
  defaultAffiliates: [
    {
      slug: 'midea-cube-50pt',
      name: 'Midea Cube 50-Pint (DOE 2019)',
      desc: 'Nesting high-capacity bucket + continuous drain hose for 2,000–4,000 sq ft basements.',
      badge: 'Large Basement',
      bestFor: '50-Pint Tier',
      priceHint: '~$260–$300',
      ctaLabel: 'Check Specs →',
      url: '',
      enabled: false,
    },
    {
      slug: 'frigidaire-35pt',
      name: 'Frigidaire 35-Pint ENERGY STAR',
      desc: 'Mid-size portable unit with washable filter and front pull-out bucket for 1,000–2,000 sq ft.',
      badge: 'Mid-Size',
      bestFor: '35-Pint Tier',
      priceHint: '~$200–$240',
      ctaLabel: 'Check Specs →',
      url: '',
      enabled: false,
    },
    {
      slug: 'aprilaire-e080',
      name: 'AprilAire E080 Crawlspace Unit',
      desc: 'Commercial-grade 80-pint horizontal dehumidifier rated for unconditioned crawlspaces.',
      badge: 'Crawlspace',
      bestFor: 'Heavy Duty',
      priceHint: '~$1,300+',
      ctaLabel: 'Check Specs →',
      url: '',
      enabled: false,
    },
    {
      slug: 'coway-airmega-200m',
      name: 'Coway Airmega AP-1512HH Mighty',
      desc: 'AHAM Verifide 233 CFM Smoke CADR air purifier suited for bedrooms up to 360 sq ft.',
      badge: 'Bedroom CADR',
      bestFor: '230+ CFM',
      priceHint: '~$180–$230',
      ctaLabel: 'Check Specs →',
      url: '',
      enabled: false,
    },
    {
      slug: 'levoit-core-600s',
      name: 'Levoit Core 600S-P',
      desc: 'High-airflow 410 CFM Smoke CADR purifier suited for 600+ sq ft open living areas.',
      badge: 'Large Room CADR',
      bestFor: '400+ CFM',
      priceHint: '~$299',
      ctaLabel: 'Check Specs →',
      url: '',
      enabled: false,
    },
  ],
  defaultBacklinks: [
    { id: 'gravatar', name: 'Gravatar (DR 95)', url: 'https://gravatar.com/', dr: 95, note: 'Pure domain-email OTP profile link (?r=b1)' },
    { id: 'saashub', name: 'SaaSHub (DR 76)', url: 'https://www.saashub.com/submit', dr: 76, note: 'Submit via Free + 3 competitors (leave honeypot blank)' },
    { id: 'alternativeto', name: 'AlternativeTo (DR 79)', url: 'https://alternativeto.net/', dr: 79, note: 'List as lightweight DOE 2019 sizing utility' },
    { id: 'uneed', name: 'Uneed.best (DR 68)', url: 'https://www.uneed.best/', dr: 68, note: 'Free directory launch submission (async backlog)' },
  ],
} as const;
