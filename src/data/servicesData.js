/**
 * Exact 6 Service Categories required by the brief.
 * Do NOT add extra categories.
 * Ready to be loaded dynamically from MongoDB / CMS later.
 */

export const serviceCategories = [
  {
    slug: 'photography-video',
    title: 'Photography and Video',
    shortTitle: 'Photography & Video',
    icon: 'Camera',
    badge: 'Studio Production',
    shortDescription:
      'Commercial shoots and motion production engineered to elevate brand perception and perform across paid, web, and retail.',
    heroDescription:
      'From crisp e-commerce packshots to cinematic brand films and scroll-stopping reels, our production team shoots assets built to convert wherever they appear.',
    image:
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Studio camera equipment prepared for commercial photography production',
    keyServices: [
      'Product & e-commerce photography',
      'Food, fashion & event shoots',
      'Drone & post-production retouching',
      'Reels, short video & brand films',
    ],
    problemsWeSolve: [
      {
        title: 'Assets that look dated or inconsistent across channels',
        description:
          'We establish repeatable lighting, styling, and colour grading systems so every product page, ad, and social tile feels unmistakably cohesive.',
      },
      {
        title: 'High production spend with too few usable formats',
        description:
          'Every shoot plan captures hero landscape frames, 4:5 editorial crops, 9:16 social cuts, and clean product details in a single production window.',
      },
      {
        title: 'Slow content turnarounds delaying campaign launches',
        description:
          'Integrated pre-production, on-set tethering, retouching, and motion editing move approved concepts from brief to launch-ready files smoothly.',
      },
    ],
    servicesIncluded: [
      { name: 'Product photography', detail: 'Studio hero, styled lifestyle, and macro texture frames.' },
      { name: 'E-commerce photography', detail: 'Consistent catalogue, white-background, and ghost-mannequin imagery.' },
      { name: 'Food photography', detail: 'Editorial plating, beverage motion, and hospitality menu suites.' },
      { name: 'Fashion photography', detail: 'Lookbooks, studio campaigns, and outdoor editorial direction.' },
      { name: 'Corporate and event photography', detail: 'Executive portraits, workspaces, conferences, and launches.' },
      { name: 'Drone', detail: 'Licensed aerial stills and stabilised footage for venues, architecture, and brands.' },
      { name: 'Retouching', detail: 'High-end colour accuracy, compositing, skin cleanup, and print prep.' },
      { name: 'Reels and short video', detail: 'Vertical hook-led cuts paced specifically for Meta, TikTok, and Shorts.' },
      { name: 'Brand films', detail: 'Narrative hero films, founder stories, and product launch cinema spots.' },
    ],
    deliverables: [
      'Creative treatment, moodboards & shot list',
      'Casting, location, prop & studio coordination',
      'Raw capture review & colour-calibrated selects',
      'Retouched web, e-commerce & print-ready exports',
      'Multi-ratio video masters (16:9, 4:5, 9:16) with captions',
      'Organised cloud asset library with usage documentation',
    ],
    relatedWorkSlugs: ['maison-verre-skincare-launch', 'atelier-roast-editorial-suite'],
    faqs: [
      {
        question: 'Can one shoot cover both e-commerce stills and paid social video?',
        answer:
          'Yes. Our call sheets are structured to run stills and motion units efficiently together, maximising asset volume from the same set, lighting, and talent.',
      },
      {
        question: 'Do you handle styling, props, and locations?',
        answer:
          'We manage end-to-end production including art direction, prop sourcing, studio booking, food/fashion stylists, and call-sheet scheduling.',
      },
      {
        question: 'How do you deliver final photography and video files?',
        answer:
          'Assets are delivered through a structured digital folder system optimised separately for web compression, paid ad specs, social formats, and high-res print.',
      },
    ],
  },
  {
    slug: 'creative-design',
    title: 'Creative Design',
    shortTitle: 'Creative Design',
    icon: 'Layers',
    badge: 'Brand & Visual Systems',
    shortDescription:
      'Disciplined visual identities, campaign creatives, motion graphics, 3D visuals, and conversion-focused landing page design.',
    heroDescription:
      'Clear design earns trust in seconds. We craft scalable brand identities and modular creative systems tailored for modern screens, ad feeds, and landing experiences.',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist brand identity design layout and creative system tools',
    keyServices: [
      'Brand identity systems',
      'Performance ad & social creatives',
      'Motion graphics & 3D visualisation',
      'Landing page design',
    ],
    problemsWeSolve: [
      {
        title: 'Weak brand recall in crowded digital feeds',
        description:
          'We build distinctive typographic, colour, and layout rules so audiences recognise your ads and content before reading the logo.',
      },
      {
        title: 'Creative fatigue slowing down paid media accounts',
        description:
          'Modular ad templates let us test fresh hooks, offers, proof angles, and visual formats rapidly without sacrificing craft.',
      },
      {
        title: 'Landing pages that fail to match the ad promise',
        description:
          'We design message-matched landing pages with clear hierarchy, proof sections, and friction-free mobile enquiry or checkout flows.',
      },
    ],
    servicesIncluded: [
      { name: 'Brand identity', detail: 'Logos, typography, colour architecture, tone cues, and brand books.' },
      { name: 'Ad creatives', detail: 'Static, carousel, and dynamic display concepts structured for paid testing.' },
      { name: 'Social creatives', detail: 'Editable editorial post grids, stories, and launch announcement packs.' },
      { name: 'Motion graphics', detail: 'Kinetic typography, product callouts, logo stings, and explainer clips.' },
      { name: '3D and creative visualisation', detail: 'Photorealistic product renders, packaging mockups, and spatial concepts.' },
      { name: 'Landing page design', detail: 'Responsive Figma UI systems built for speed, clarity, and conversion.' },
    ],
    deliverables: [
      'Master brand guideline documentation',
      'Editable source design files (Figma / Adobe suite)',
      'Multi-format paid ad and social creative kits',
      'Motion graphic masters and modular templates',
      '3D scene stills and turntable renders',
      'Desktop and mobile landing page prototypes',
    ],
    relatedWorkSlugs: ['solis-audio-campaign-system', 'maison-verre-skincare-launch'],
    faqs: [
      {
        question: 'Can you refresh our existing identity instead of starting from zero?',
        answer:
          'Absolutely. We frequently evolve existing brands for digital readability, introducing cleaner typography, contrast, and modular campaign layouts while preserving equity.',
      },
      {
        question: 'Are landing page designs delivered ready for developers?',
        answer:
          'Yes. Every page ships with structured Figma components, responsive breakpoints, typography specs, spacing tokens, and interactive state notes.',
      },
      {
        question: 'Do you support ongoing creative sprints for paid media?',
        answer:
          'Yes. Many clients pair Creative Design with Paid Media so performance learnings feed directly into the next batch of creative variations.',
      },
    ],
  },
  {
    slug: 'search-marketing',
    title: 'Search Marketing',
    shortTitle: 'Search Marketing',
    icon: 'Search',
    badge: 'Organic & AI Search',
    shortDescription:
      'Capture high-intent demand across classic search engines and AI-powered answer platforms with technical rigour and structured content.',
    heroDescription:
      'Search behaviour is evolving rapidly. We pair rock-solid technical SEO, commercial content, local visibility, and AI search readiness (GEO/AEO) so buyers find you first.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean laptop workspace showing structured search and analytics planning',
    keyServices: [
      'Technical, local & e-commerce SEO',
      'Commercial content SEO',
      'AI search GEO / AEO optimisation',
      'Integrated SEM alignment',
    ],
    problemsWeSolve: [
      {
        title: 'Technical crawl issues holding back valuable pages',
        description:
          'We diagnose indexing traps, Core Web Vitals bottlenecks, schema gaps, and internal link weaknesses to give search engines clean access.',
      },
      {
        title: 'Traffic that looks busy in reports but fails to convert',
        description:
          'We prioritise commercial and high-intent topic clusters mapped directly to product categories, service pages, and buyer questions.',
      },
      {
        title: 'Uncertain visibility in AI summaries and answer engines',
        description:
          'Through GEO/AEO practices—structured data, clear entity definitions, and authoritative concise answers—we position your brand for generative discovery.',
      },
    ],
    servicesIncluded: [
      { name: 'Technical SEO', detail: 'Site architecture, crawl hygiene, speed, canonicals, and structured schema.' },
      { name: 'Local SEO', detail: 'Google Business Profile optimisation, citations, and regional landing clarity.' },
      { name: 'E-commerce SEO', detail: 'Faceted navigation rules, category copy, product schema, and feed harmony.' },
      { name: 'Content SEO', detail: 'Intent-led content briefs, pillar hubs, and editorial optimisation.' },
      { name: 'AI search GEO/AEO', detail: 'Entity clarity, answer-focused formatting, and citation readiness for AI search.' },
      { name: 'SEM', detail: 'Coordinated organic and paid search coverage to protect brand terms and gaps.' },
    ],
    deliverables: [
      'Prioritised technical SEO audit & dev-ready tickets',
      'Keyword & search-intent demand map',
      'Structured data / JSON-LD implementation guidance',
      'Monthly content calendar & optimised page briefs',
      'GEO/AEO entity and answer-visibility review',
      'Organic pipeline and query performance reporting',
    ],
    relatedWorkSlugs: ['nordic-cloud-search-architecture'],
    faqs: [
      {
        question: 'What is the difference between SEO and GEO/AEO?',
        answer:
          'Traditional SEO focuses on ranking pages in search engine results. GEO (Generative Engine Optimisation) and AEO (Answer Engine Optimisation) ensure your brand facts, expertise, and answers are clearly structured to be surfaced and cited by AI-powered search experiences.',
      },
      {
        question: 'How long before SEO changes show measurable momentum?',
        answer:
          'Technical fixes can improve crawlability and indexing within weeks, while compounding organic authority and competitive ranking gains typically build over 3 to 6 months.',
      },
      {
        question: 'Do you coordinate organic SEO with our paid search team?',
        answer:
          'Yes. Sharing query conversion data between SEM and SEO avoids wasted spend and directs content toward search terms already proven to drive enquiries or revenue.',
      },
    ],
  },
  {
    slug: 'paid-media',
    title: 'Paid Media (PPC)',
    shortTitle: 'Paid Media (PPC)',
    icon: 'Target',
    badge: 'Performance Acquisition',
    shortDescription:
      'Disciplined media buying across search, social, shopping, and video channels—paired with creative testing and transparent attribution.',
    heroDescription:
      'Media budgets work harder when account structure, tracking hygiene, landing pages, and fresh creative operate as one system. We manage acquisition with commercial discipline.',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
    alt: 'Performance campaign planning and media analysis displayed on a clean screen',
    keyServices: [
      'Google & Microsoft Ads',
      'Meta, LinkedIn & YouTube campaigns',
      'Shopping & marketplace ads',
      'Full-funnel remarketing',
    ],
    problemsWeSolve: [
      {
        title: 'Wasted ad spend on broad, unqualified clicks',
        description:
          'Tight campaign segmentation, negative keyword governance, clean feed attributes, and qualified conversion signals focus budget on real buyers.',
      },
      {
        title: 'Disconnected media buyers and creative teams',
        description:
          'Because our studio sits next to our buyers, winning hooks get scaled quickly and fatigued ad sets are refreshed before costs spike.',
      },
      {
        title: 'Platform dashboards claiming overlapping credit',
        description:
          'We reconcile ad platform metrics against clean CRM, GA4, and revenue tracking so budget allocation reflects net business impact.',
      },
    ],
    servicesIncluded: [
      { name: 'Google and Microsoft Ads', detail: 'High-intent search, PMax governance, brand protection, and display.' },
      { name: 'Meta', detail: 'Full-funnel Facebook and Instagram acquisition structured around creative testing.' },
      { name: 'LinkedIn', detail: 'Account-based and role-targeted B2B lead generation and thought-leadership promotion.' },
      { name: 'YouTube', detail: 'Reach, consideration, and direct-response video sequences aligned to scripts.' },
      { name: 'Shopping and marketplace ads', detail: 'Merchant Center feed optimisation, Shopping segmentation, and retail media.' },
      { name: 'Remarketing', detail: 'Dynamic catalogue recovery and sequenced re-engagement without ad fatigue.' },
    ],
    deliverables: [
      'Paid media account audit & restructuring roadmap',
      'Channel budget split & testing framework',
      'Weekly bid, query, audience & creative optimisations',
      'Product feed & Merchant Center optimisation specs',
      'Creative briefing feedback loops for production',
      'Executive performance dashboard & sprint summaries',
    ],
    relatedWorkSlugs: ['solis-audio-campaign-system', 'nordic-cloud-search-architecture'],
    faqs: [
      {
        question: 'Do we keep full ownership of our ad accounts?',
        answer:
          'Always. Every ad account, pixel, product feed, and historical dataset remains strictly owned by your company.',
      },
      {
        question: 'Is ad spend included in your agency fee?',
        answer:
          'No. Media spend is billed directly by Google, Meta, Microsoft, LinkedIn, or marketplace platforms for complete financial transparency.',
      },
      {
        question: 'Which platform should we start with?',
        answer:
          'It depends on your buying cycle and demand maturity. During Discovery, we map whether high-intent search, visual paid social, B2B LinkedIn, or shopping should lead.',
      },
    ],
  },
  {
    slug: 'social-content',
    title: 'Social and Content',
    shortTitle: 'Social & Content',
    icon: 'Share2',
    badge: 'Community & Retention',
    shortDescription:
      'Consistent editorial presence, creator partnerships, sharp brand copywriting, and lifecycle email and WhatsApp programmes.',
    heroDescription:
      'Attention compounds when your brand shows up clearly and consistently. We combine editorial strategy, community management, creator workflows, and direct messaging to build loyal audiences.',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    alt: 'Editorial content creation and social campaign planning workspace',
    keyServices: [
      'Social media management & marketing',
      'Influencer & creator campaigns',
      'Conversion-focused copywriting',
      'Email & WhatsApp marketing',
    ],
    problemsWeSolve: [
      {
        title: 'Posting inconsistently with no cohesive brand voice',
        description:
          'Clear content pillars, editorial calendars, and tone guidelines turn reactive posting into a dependable brand asset.',
      },
      {
        title: 'Unstructured creator collaborations with unclear output',
        description:
          'We handle vetting, briefs, usage rights coordination, deliverable tracking, and content whitelisting readiness.',
      },
      {
        title: 'Traffic acquired once and never nurtured again',
        description:
          'Segmented email and WhatsApp flows convert first-time visitors, recover abandoned journeys, and grow repeat customer value.',
      },
    ],
    servicesIncluded: [
      { name: 'Social media management', detail: 'Editorial calendars, scheduling, community responses, and monthly reviews.' },
      { name: 'Social media marketing', detail: 'Paid social amplification, launch calendars, and growth experiments.' },
      { name: 'Influencer and creator campaigns', detail: 'Discovery, briefing, coordination, and usage-rights management.' },
      { name: 'Copywriting', detail: 'Web pages, campaign scripts, ad hooks, newsletters, and editorial articles.' },
      { name: 'Email and WhatsApp marketing', detail: 'Lifecycle automation flows, broadcast campaigns, and consent-led retention.' },
    ],
    deliverables: [
      'Channel-specific content strategy & voice guide',
      'Monthly social calendar with captions & creative briefs',
      'Creator shortlist, briefing deck & tracking sheet',
      'Campaign and website copy decks',
      'Email & WhatsApp automation architecture and templates',
      'Engagement, retention & assisted-conversion reporting',
    ],
    relatedWorkSlugs: ['atelier-roast-editorial-suite', 'maison-verre-skincare-launch'],
    faqs: [
      {
        question: 'Can you shoot the photo and video assets for our social calendar?',
        answer:
          'Yes. Pairing Social and Content with our in-house Photography and Video studio keeps your grid cohesive and removes coordination friction.',
      },
      {
        question: 'How do you approach WhatsApp marketing responsibly?',
        answer:
          'We design strictly opt-in, permission-based WhatsApp flows focused on genuinely useful updates—order notifications, consultation reminders, and curated launches—never spam.',
      },
      {
        question: 'Do you handle comment and DM moderation?',
        answer:
          'We agree clear response playbooks and escalation guidelines for enquiries, product questions, and community comments during business hours.',
      },
    ],
  },
  {
    slug: 'data-growth',
    title: 'Data and Growth',
    shortTitle: 'Data & Growth',
    icon: 'BarChart3',
    badge: 'Analytics & Conversion',
    shortDescription:
      'Trustworthy tracking, decision-ready dashboards, conversion optimisation, automation, AI workflows, and senior growth consulting.',
    heroDescription:
      'Growth stalls when teams cannot trust their numbers. We clean up measurement foundations, build clear executive dashboards, streamline operations with automation, and improve conversion rates systematically.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Executive analytics dashboard and growth data strategy setup',
    keyServices: [
      'Marketing analytics & dashboards',
      'Tracking setup & attribution',
      'Conversion optimisation (CRO)',
      'Automation, AI workflows & consulting',
    ],
    problemsWeSolve: [
      {
        title: 'Conflicting numbers across analytics, CRM, and ad platforms',
        description:
          'We audit tags, event schemas, UTMs, and server-side tracking so every team aligns around one trustworthy source of truth.',
      },
      {
        title: 'Reports filled with vanity metrics instead of decisions',
        description:
          'Role-specific dashboards surface cost per qualified lead, margin-aware ROAS, funnel drop-offs, and next-step priorities in seconds.',
      },
      {
        title: 'Manual reporting and slow lead follow-up workflows',
        description:
          'Practical marketing automation and AI-assisted workflows eliminate repetitive handoffs while keeping human oversight in control.',
      },
    ],
    servicesIncluded: [
      { name: 'Marketing analytics', detail: 'GA4 audits, cohort analysis, channel contribution, and funnel diagnostics.' },
      { name: 'Data visualisation dashboards', detail: 'Clean executive and channel dashboards built for rapid decisions.' },
      { name: 'Tracking setup', detail: 'GTM architecture, consent mode, enhanced conversions, and server-side events.' },
      { name: 'Conversion optimisation', detail: 'UX friction audits, hypothesis testing, heatmaps, and landing page experiments.' },
      { name: 'Marketing automation', detail: 'CRM lead routing, lifecycle triggers, scoring, and Slack/email alerts.' },
      { name: 'AI workflows', detail: 'Safe, auditable AI-assisted research, tagging, and reporting pipelines.' },
      { name: 'Strategy consulting', detail: 'Quarterly commercial roadmaps, team capability audits, and channel investment guidance.' },
    ],
    deliverables: [
      'Measurement plan & event taxonomy blueprint',
      'Audited GTM, GA4 & platform conversion tracking setup',
      'Custom live reporting dashboard & data dictionary',
      'Prioritised CRO test backlog & experiment readouts',
      'Documented automation and AI workflow SOPs',
      'Quarterly executive strategy review deck',
    ],
    relatedWorkSlugs: ['nordic-cloud-search-architecture'],
    faqs: [
      {
        question: 'Can you fix broken GA4 or Google Tag Manager setups before we run ads?',
        answer:
          'Yes—we strongly recommend it. Clean tracking prevents ad algorithms from optimising toward duplicate or low-value events.',
      },
      {
        question: 'Will dashboards be easy for non-technical leadership to read?',
        answer:
          'That is our core design principle. We strip away clutter so founders and marketing leads can grasp pipeline health and channel ROI in under two minutes.',
      },
      {
        question: 'What kind of AI workflows do you implement?',
        answer:
          'Practical, privacy-conscious automations such as lead enrichment summaries, search query clustering, creative brief structuring, and automated reporting digests—always with human QA.',
      },
    ],
  },
];

/**
 * 9 Priority Service Detail Pages (within the 8–10 required target).
 * Other sub-services remain listed cleanly on their parent category pages.
 */
export const priorityServices = [
  {
    slug: 'product-ecommerce-photography',
    categorySlug: 'photography-video',
    title: 'Product & E-commerce Photography',
    eyebrow: 'Photography and Video',
    summary:
      'Consistent, high-converting packshots, styled product scenes, and macro texture imagery tailored for product pages, marketplaces, and paid ads.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist commercial product photography shot in clean studio light',
    problem:
      'Shoppers cannot touch your product online. Dim lighting, inconsistent framing, and mismatched colour tones quietly erode trust, raise return rates, and weaken paid shopping performance.',
    solution:
      'We build repeatable studio lighting setups and styling guides tailored to your catalogue—producing clean e-commerce essentials alongside elevated lifestyle imagery ready for ads and retail banners.',
    whatsIncluded: [
      'Pre-shoot creative direction and SKU shot list',
      'Pure white or neutral seamless catalogue packshots',
      'Styled hero compositions and prop-led lifestyle scenes',
      'Colour-matched retouching and dust/reflection cleanup',
      'Marketplace and Shopify-ready crop exports',
      'Optional transparent PNG cut-outs for paid ad templates',
    ],
    deliverables: [
      'Master TIFF archives + compressed WebP/JPG web suite',
      'Consistent aspect ratios (1:1, 4:5, 16:9)',
      'Retail & paid shopping compliant primary images',
      'Shot-by-shot SKU file naming convention',
    ],
    process: [
      { step: '01', title: 'Sample Intake & Brief', detail: 'Catalogue review, brand lighting guide, and SKU priority list.' },
      { step: '02', title: 'Set Build & Lighting Test', detail: 'Reference frame signed off before full batch shooting begins.' },
      { step: '03', title: 'Production Shoot', detail: 'Tethered studio capture ensuring sharp focus and angle consistency.' },
      { step: '04', title: 'Retouching & Delivery', detail: 'Colour accuracy checks, format exports, and structured cloud handover.' },
    ],
    relatedWorkSlugs: ['maison-verre-skincare-launch', 'solis-audio-campaign-system'],
    relatedServiceRefs: [
      { categorySlug: 'photography-video', slug: 'brand-films-reels', label: 'Brand Films & Short-Form Reels' },
      { categorySlug: 'creative-design', slug: 'ad-social-creatives', label: 'Performance Ad & Social Creatives' },
    ],
    faqs: [
      {
        question: 'Can we ship products directly to your studio?',
        answer:
          'Yes. We log incoming SKUs upon arrival, coordinate steaming/prep where needed, and arrange return shipping or archiving once selects are approved.',
      },
      {
        question: 'How do you keep future product drops matching older imagery?',
        answer:
          'Every catalogue receives a saved lighting diagram, camera distance note, and colour grade profile so new releases blend seamlessly.',
      },
    ],
  },
  {
    slug: 'brand-films-reels',
    categorySlug: 'photography-video',
    title: 'Brand Films & Short-Form Reels',
    eyebrow: 'Photography and Video',
    summary:
      'Story-driven hero brand films paired with fast-paced vertical reels designed specifically for web headers, YouTube, Meta, and social discovery.',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cinema production crew filming a brand film on location',
    problem:
      'Too many businesses commission one long brand film that gathers dust on a homepage—with no vertical hooks, caption pacing, or cutdowns suited to modern social feeds.',
    solution:
      'We script and shoot modular cinema productions so a single shoot delivers your flagship brand film plus a library of sharp 6-to-30-second vertical reels and paid video variations.',
    whatsIncluded: [
      'Concept scripting, storyboarding, and hook planning',
      'Director of photography, sound, lighting, and crew',
      'Multi-camera capture for clean widescreen and vertical framing',
      'Editorial cut, licensed music, sound design, and colour grade',
      'Burned-in and SRT caption versions for silent autoplay feeds',
      'Multiple opening hooks for paid media A/B testing',
    ],
    deliverables: [
      '1 flagship brand film (60–120s, 4K master)',
      'Cutdown teaser pack (15s and 30s)',
      'Vertical reel suite (9:16) with hook variants',
      'Clean raw B-roll highlights reel if scoped',
    ],
    process: [
      { step: '01', title: 'Story & Hook Architecture', detail: 'Align core narrative with exact channel placements and runtimes.' },
      { step: '02', title: 'Pre-Production', detail: 'Casting, location scouting, schedule, and technical camera prep.' },
      { step: '03', title: 'Principal Photography', detail: 'Directed filming capturing both widescreen cinema and vertical social frames.' },
      { step: '04', title: 'Edit, Grade & Versioning', detail: 'Structured review rounds delivering masters across every ratio.' },
    ],
    relatedWorkSlugs: ['maison-verre-skincare-launch', 'atelier-roast-editorial-suite'],
    relatedServiceRefs: [
      { categorySlug: 'photography-video', slug: 'product-ecommerce-photography', label: 'Product & E-commerce Photography' },
      { categorySlug: 'paid-media', slug: 'google-meta-ads', label: 'Google, Microsoft & Meta Ads' },
    ],
    faqs: [
      {
        question: 'Can you edit reels from footage we already captured?',
        answer:
          'If existing footage meets quality and resolution standards, we can structure post-production edits—or recommend targeted pickup shoots where gaps exist.',
      },
      {
        question: 'Are captions included for mobile feeds?',
        answer:
          'Yes. Most mobile viewers watch muted initially, so clean, on-brand typography captions are included across vertical cuts.',
      },
    ],
  },
  {
    slug: 'brand-identity',
    categorySlug: 'creative-design',
    title: 'Brand Identity & Visual Systems',
    eyebrow: 'Creative Design',
    summary:
      'Distinctive, digital-first identity systems—logos, typography, colour palettes, layout grids, and clear guidelines built to scale effortlessly.',
    image:
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80',
    alt: 'Editorial brand identity system swatches and stationery',
    problem:
      'A logo alone cannot carry a growing business. Without consistent typography, colour hierarchy, and digital component rules, every new deck, ad, and web page looks improvised.',
    solution:
      'We build disciplined, timeless visual identities designed specifically for modern web, mobile, social, and print applications—documented so internal teams and partners stay consistent.',
    whatsIncluded: [
      'Visual audit and competitive positioning review',
      'Primary wordmark, monogram, and responsive logo lockups',
      'Typography pairing and accessible colour system',
      'Art direction guidelines for photography and motion',
      'Core stationery, deck, or packaging applications',
      'Comprehensive digital brand guidelines document',
    ],
    deliverables: [
      'Vector logo suite (SVG, EPS, PDF, PNG)',
      'Digital brand book PDF + Figma token library',
      'Social profile & launch template kit',
      'Presentation deck master layout',
    ],
    process: [
      { step: '01', title: 'Brand Discovery', detail: 'Stakeholder interviews, audience cues, and category differentiation map.' },
      { step: '02', title: 'Creative Territories', detail: 'Two clear visual directions presented in real-world mockups.' },
      { step: '03', title: 'System Refinement', detail: 'Fine-tuning typography, grid proportions, contrast, and scalability.' },
      { step: '04', title: 'Guidelines Handover', detail: 'Packaging clean assets and practical usage rules for your team.' },
    ],
    relatedWorkSlugs: ['solis-audio-campaign-system'],
    relatedServiceRefs: [
      { categorySlug: 'creative-design', slug: 'ad-social-creatives', label: 'Performance Ad & Social Creatives' },
      { categorySlug: 'photography-video', slug: 'brand-films-reels', label: 'Brand Films & Short-Form Reels' },
    ],
    faqs: [
      {
        question: 'How long does a full brand identity engagement take?',
        answer:
          'Typically 4 to 8 weeks depending on feedback speed, stakeholder approvals, and the breadth of packaging or digital templates required.',
      },
      {
        question: 'Will our team be able to edit templates after launch?',
        answer:
          'Yes. We build clean, organised Figma and presentation templates designed for everyday marketing teams to use confidently.',
      },
    ],
  },
  {
    slug: 'ad-social-creatives',
    categorySlug: 'creative-design',
    title: 'Performance Ad & Social Creatives',
    eyebrow: 'Creative Design',
    summary:
      'Modular static, carousel, and motion ad creative suites engineered to stop the scroll, explain value clearly, and fight creative fatigue.',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern abstract geometric design system used for performance ad creatives',
    problem:
      'Paid media algorithms rely heavily on creative diversity to reach new buyers. Relying on a single static ad graphic drives up frequency, wastes budget, and stalls acquisition.',
    solution:
      'We pair persuasive messaging hierarchies with sharp visual design—delivering structured testing batches across angles, formats, and placements every sprint.',
    whatsIncluded: [
      'Creative angle & hook matrix based on buyer objections',
      'Static comparison, proof, editorial, and offer layouts',
      'Swipeable multi-frame carousel storytelling packs',
      'Lightweight motion ad variations with crisp text pacing',
      'Platform-safe zoning for Meta, LinkedIn, YouTube, and Display',
      'Iterative refreshes informed by live CTR and thumb-stop metrics',
    ],
    deliverables: [
      'Multi-ratio ad sets (1:1, 4:5, 9:16, 16:9)',
      'Editable Figma component library for rapid variations',
      'Structured naming sheet mapped to ad test hypotheses',
      'Motion MP4 exports optimised for fast feed loading',
    ],
    process: [
      { step: '01', title: 'Performance & Angle Audit', detail: 'Review historical winners, comments, and competitor feed patterns.' },
      { step: '02', title: 'Concept Wireframes', detail: 'Draft clear headline hooks and visual proofs before high-polish design.' },
      { step: '03', title: 'Design & Motion Build', detail: 'Produce cohesive static and animated variants across required ratios.' },
      { step: '04', title: 'Learn & Iterate', detail: 'Retire fatigued sets and double down on validated visual structures.' },
    ],
    relatedWorkSlugs: ['solis-audio-campaign-system', 'maison-verre-skincare-launch'],
    relatedServiceRefs: [
      { categorySlug: 'paid-media', slug: 'google-meta-ads', label: 'Google, Microsoft & Meta Ads' },
      { categorySlug: 'social-content', slug: 'social-media-management', label: 'Social Media Management & Campaigns' },
    ],
    faqs: [
      {
        question: 'Can you adapt our existing product photography into ad sets?',
        answer:
          'Yes. We routinely build high-performing creative variations from client photo libraries, and advise when a targeted studio shoot will unlock stronger results.',
      },
      {
        question: 'Do you write the ad copy and headlines too?',
        answer:
          'Yes. Visual layout and copywriting are developed together so headlines, proof badges, and CTAs work harmoniously in under two seconds.',
      },
    ],
  },
  {
    slug: 'technical-seo',
    categorySlug: 'search-marketing',
    title: 'Technical & E-commerce SEO',
    eyebrow: 'Search Marketing',
    summary:
      'Clean crawl architecture, Core Web Vitals tuning, structured schema, and category-level optimisation that help search engines rank your highest-value pages.',
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Structured web metrics and technical SEO architecture review',
    problem:
      'Bloated templates, duplicate filter URLs, broken redirects, and slow mobile rendering quietly block qualified organic traffic from reaching your core service and product pages.',
    solution:
      'We conduct deep engineering-grade SEO audits and turn findings into clear, prioritised implementation tickets—followed by ongoing monitoring and commercial category optimisation.',
    whatsIncluded: [
      'Full site crawl, indexation, and log/coverage diagnostics',
      'Core Web Vitals and mobile performance review',
      'Canonical, pagination, and faceted-filter architecture rules',
      'Internal linking blueprint and orphan-page cleanup',
      'Product, breadcrumb, FAQ, and Organisation schema guidance',
      'International hreflang review where applicable',
    ],
    deliverables: [
      'Prioritised technical SEO roadmap (impact vs. effort)',
      'Developer-ready ticket specifications',
      'Schema JSON-LD validation templates',
      'Post-deployment QA crawl verification report',
    ],
    process: [
      { step: '01', title: 'Deep Technical Crawl', detail: 'Benchmark index health, templates, speed, and rendering gaps.' },
      { step: '02', title: 'Prioritised Action Plan', detail: 'Sequence fixes around revenue-critical pages first.' },
      { step: '03', title: 'Dev Collaboration & QA', detail: 'Support implementation in staging and verify live deployments.' },
      { step: '04', title: 'Ongoing Monitoring', detail: 'Guard against regressions across future site releases.' },
    ],
    relatedWorkSlugs: ['nordic-cloud-search-architecture'],
    relatedServiceRefs: [
      { categorySlug: 'search-marketing', slug: 'ai-search-geo-aeo', label: 'AI Search (GEO & AEO)' },
      { categorySlug: 'data-growth', slug: 'analytics-tracking-cro', label: 'Analytics, Tracking & CRO' },
    ],
    faqs: [
      {
        question: 'Do you implement fixes directly or work with our developers?',
        answer:
          'We happily collaborate directly with your engineering team via clear tickets and staging QA, and can advise on CMS configuration adjustments.',
      },
      {
        question: 'Is this suitable for Shopify, WordPress, or custom React sites?',
        answer:
          'Yes. Our recommendations are tailored to your specific stack—including SSR/prerendering nuances for modern JavaScript frontends.',
      },
    ],
  },
  {
    slug: 'ai-search-geo-aeo',
    categorySlug: 'search-marketing',
    title: 'AI Search (GEO & AEO)',
    eyebrow: 'Search Marketing',
    summary:
      'Prepare your brand for generative AI answers and zero-click search through clear entity positioning, structured data, and authoritative content architecture.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abstract blue and navy digital network representing AI search visibility',
    problem:
      'Buyers increasingly ask AI assistants and search overviews to compare providers before visiting a website. Thin, unstructured pages risk becoming invisible in these summaries.',
    solution:
      'We strengthen your brand’s machine-readable clarity—combining crisp answer-first content, verifiable citations, clean schema markup, and topical authority across the questions buyers actually ask.',
    whatsIncluded: [
      'AI search & answer-engine visibility baseline review',
      'Entity consistency audit across site and key directories',
      'Question-led content restructuring for direct answer extraction',
      'Structured schema reinforcement (FAQ, Product, Service, Author)',
      'Digital PR & authoritative citation readiness recommendations',
      'Clear tracking notes for AI referral traffic in analytics',
    ],
    deliverables: [
      'GEO / AEO opportunity assessment report',
      'Priority query & comparison prompt library',
      'Content restructuring briefs for core pages',
      'Structured data specification pack',
    ],
    process: [
      { step: '01', title: 'Prompt & Entity Audit', detail: 'Assess how major answer engines currently describe your category and brand.' },
      { step: '02', title: 'Architecture & Schema', detail: 'Clarify brand facts, authorship, services, and structured markup.' },
      { step: '03', title: 'Answer-First Content', detail: 'Publish concise, trustworthy comparisons, guides, and FAQs.' },
      { step: '04', title: 'Measurement & Refinement', detail: 'Track assisted visits, branded search lift, and evolving answer coverage.' },
    ],
    relatedWorkSlugs: ['nordic-cloud-search-architecture'],
    relatedServiceRefs: [
      { categorySlug: 'search-marketing', slug: 'technical-seo', label: 'Technical & E-commerce SEO' },
      { categorySlug: 'data-growth', slug: 'analytics-tracking-cro', label: 'Analytics, Tracking & CRO' },
    ],
    faqs: [
      {
        question: 'Does GEO/AEO replace traditional SEO?',
        answer:
          'No—it builds directly on strong technical SEO, fast site performance, and genuinely helpful content while adding clearer entity and answer formatting.',
      },
      {
        question: 'Can anyone guarantee citations in AI answers?',
        answer:
          'No ethical agency guarantees specific AI outputs. We focus on durable fundamentals—clarity, technical accessibility, structured facts, and credible expertise—that steadily improve visibility.',
      },
    ],
  },
  {
    slug: 'google-meta-ads',
    categorySlug: 'paid-media',
    title: 'Google, Microsoft & Meta Ads',
    eyebrow: 'Paid Media (PPC)',
    summary:
      'Disciplined full-funnel acquisition uniting high-intent search capture with creative-led paid social across Google, Microsoft, Facebook, and Instagram.',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
    alt: 'Digital marketing team reviewing search and paid social campaign strategy',
    problem:
      'Rising CPMs and automated campaign defaults punish lazy account structures. Brands often overpay for branded clicks, duplicate conversions, or irrelevant audiences without noticing.',
    solution:
      'We rebuild paid accounts around clear commercial signals—segmenting high-intent search, governing shopping feeds, running disciplined Meta creative tests, and reporting honestly against net goals.',
    whatsIncluded: [
      'Account structure, bidding, and wasted-spend audit',
      'Google & Microsoft Search, Shopping, and brand defence',
      'Meta prospecting, creative testing, and remarketing campaigns',
      'Negative keyword hygiene and placement quality reviews',
      'Direct coordination with ad creative and landing page teams',
      'Clean server-side/enhanced conversion signal validation',
    ],
    deliverables: [
      '90-day acquisition & testing roadmap',
      'Weekly account optimisation log',
      'Monthly creative feedback brief',
      'Transparent live spend & outcome dashboard',
    ],
    process: [
      { step: '01', title: 'Audit & Signal Check', detail: 'Verify conversion tracking accuracy and diagnose spend leakage.' },
      { step: '02', title: 'Rebuild & Creative Prep', detail: 'Launch clean campaign architecture paired with tested ad assets.' },
      { step: '03', title: 'Active Optimisation', detail: 'Weekly pacing, query filtering, and creative iteration cycles.' },
      { step: '04', title: 'Controlled Scaling', detail: 'Expand budget strictly into profitable, validated demand pools.' },
    ],
    relatedWorkSlugs: ['solis-audio-campaign-system', 'nordic-cloud-search-architecture'],
    relatedServiceRefs: [
      { categorySlug: 'creative-design', slug: 'ad-social-creatives', label: 'Performance Ad & Social Creatives' },
      { categorySlug: 'data-growth', slug: 'analytics-tracking-cro', label: 'Analytics, Tracking & CRO' },
    ],
    faqs: [
      {
        question: 'Why manage Google, Microsoft, and Meta together?',
        answer:
          'Social creates demand while search captures it. Managing both in one team aligns messaging, budgets, frequency, and true incremental reporting.',
      },
      {
        question: 'Do you require long lock-in contracts?',
        answer:
          'Our engagement terms are structured clearly during proposal stage with transparent deliverables and review milestones.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    categorySlug: 'social-content',
    title: 'Social Media Management & Campaigns',
    eyebrow: 'Social and Content',
    summary:
      'Editorial content systems, short-form publishing, community care, and campaign storytelling built to grow brand credibility and engaged audiences.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Creative social strategy team planning monthly editorial campaigns',
    problem:
      'Inconsistent posting, generic templates, and disconnected brand tone erode credibility—making potential buyers question whether a company is active and trustworthy.',
    solution:
      'We act as your dedicated editorial desk: planning purposeful monthly content pillars, coordinating shoots and design, publishing cleanly, responding thoughtfully, and reporting what actually resonates.',
    whatsIncluded: [
      'Channel strategy across Instagram, LinkedIn, TikTok, or YouTube Shorts',
      'Monthly editorial calendar with visual & copy approvals',
      'Post formatting, hashtag/caption craft, and scheduling',
      'Community management playbook and enquiry routing',
      'Campaign launch coordination with paid social and creators',
      'Monthly insight digest highlighting audience takeaways',
    ],
    deliverables: [
      'Social playbook & content pillar matrix',
      'Pre-approved monthly publishing calendar',
      'Designed post/carousel/reel assets (when scoped with Studio)',
      'Monthly performance & next-month action summary',
    ],
    process: [
      { step: '01', title: 'Voice & Pillar Alignment', detail: 'Define themes, cadence, visual look, and community tone.' },
      { step: '02', title: 'Monthly Production Sprint', detail: 'Write, design, or shoot a full month of cohesive content ahead of schedule.' },
      { step: '03', title: 'Approval & Publishing', detail: 'Streamlined review cycle followed by consistent scheduling and care.' },
      { step: '04', title: 'Review & Refine', detail: 'Use saves, shares, watch time, and traffic to sharpen next month’s slate.' },
    ],
    relatedWorkSlugs: ['atelier-roast-editorial-suite'],
    relatedServiceRefs: [
      { categorySlug: 'photography-video', slug: 'brand-films-reels', label: 'Brand Films & Short-Form Reels' },
      { categorySlug: 'creative-design', slug: 'ad-social-creatives', label: 'Performance Ad & Social Creatives' },
    ],
    faqs: [
      {
        question: 'Can we review and approve posts before anything goes live?',
        answer:
          'Yes. Nothing publishes without passing through your agreed sign-off schedule.',
      },
      {
        question: 'Do you also run LinkedIn executive or company presence?',
        answer:
          'Yes. For B2B brands, we tailor LinkedIn calendars around industry point-of-view content, case notes, and clear commercial positioning.',
      },
    ],
  },
  {
    slug: 'analytics-tracking-cro',
    categorySlug: 'data-growth',
    title: 'Analytics, Tracking & CRO',
    eyebrow: 'Data and Growth',
    summary:
      'Trustworthy measurement setups, clear executive dashboards, and structured conversion rate optimisation so every marketing dollar compounds further.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean data analytics dashboard monitoring conversion funnel steps',
    problem:
      'Broken tracking triggers, duplicate form events, and leaky landing pages cause teams to misallocate budget and leave ready-to-buy visitors unconverted.',
    solution:
      'We clean up your data foundation first, build concise decision dashboards, and execute disciplined hypothesis-led UX and landing page tests to improve conversion efficiency.',
    whatsIncluded: [
      'Full GA4, GTM, pixel, and CRM tracking audit',
      'Event taxonomy design and enhanced/server-side setup guidance',
      'Executive Looker Studio or custom reporting dashboards',
      'Funnel drop-off, session recording, and UX friction analysis',
      'Prioritised CRO testing backlog (copy, hierarchy, forms, mobile)',
      'Clear post-test readouts and rollout documentation',
    ],
    deliverables: [
      'Verified measurement plan & QA sign-off sheet',
      'Live multi-channel executive dashboard',
      'Quarterly CRO audit & hypothesis backlog',
      'Test result summaries with next-step recommendations',
    ],
    process: [
      { step: '01', title: 'Tracking Audit', detail: 'Find gaps, duplicates, attribution blind spots, and consent issues.' },
      { step: '02', title: 'Instrumentation & QA', detail: 'Cleanly implement events, UTM standards, and dashboard pipelines.' },
      { step: '03', title: 'Funnel Diagnosis', detail: 'Combine quantitative metrics with qualitative UX inspection.' },
      { step: '04', title: 'Test & Scale', detail: 'Run focused landing page and flow experiments, rolling out verified wins.' },
    ],
    relatedWorkSlugs: ['nordic-cloud-search-architecture'],
    relatedServiceRefs: [
      { categorySlug: 'paid-media', slug: 'google-meta-ads', label: 'Google, Microsoft & Meta Ads' },
      { categorySlug: 'search-marketing', slug: 'technical-seo', label: 'Technical & E-commerce SEO' },
    ],
    faqs: [
      {
        question: 'Can this be engaged as a standalone project before a retainer?',
        answer:
          'Yes. Many clients begin with a focused tracking and dashboard sprint so leadership gains immediate clarity before committing to ongoing growth work.',
      },
      {
        question: 'How do you choose what to test first in CRO?',
        answer:
          'We score hypotheses by traffic volume, commercial impact, confidence of evidence, and implementation effort—prioritising high-intent pages first.',
      },
    ],
  },
];

export function getCategoryBySlug(slug) {
  return serviceCategories.find((cat) => cat.slug === slug);
}

export function getServiceBySlugs(categorySlug, serviceSlug) {
  return priorityServices.find(
    (srv) => srv.categorySlug === categorySlug && srv.slug === serviceSlug
  );
}

export function getPriorityServicesForCategory(categorySlug) {
  return priorityServices.filter((srv) => srv.categorySlug === categorySlug);
}
