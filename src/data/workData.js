/**
 * Demonstration Projects — STRICTLY labelled "Concept Work".
 * Do NOT present these as real clients or fabricated results.
 * Chart series represent clearly labelled illustrative target models for template preview.
 */

export const workProjects = [
  {
    slug: 'maison-verre-skincare-launch',
    title: 'Botanical Skincare Launch Suite',
    clientName: 'Maison Verre (Concept Brand)',
    isConceptWork: true,
    category: 'Photography and Video',
    categorySlug: 'photography-video',
    servicesUsed: [
      'Product & E-commerce Photography',
      'Brand Films & Short-Form Reels',
      'Ad & Social Creatives',
    ],
    shortDescription:
      'A concept studio launch demonstrating unified packshots, editorial daylight photography, vertical launch reels, and modular paid social creative systems.',
    thumbnail:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist glass skincare serum bottle styled on pale architectural stone',
    overview:
      'Designed as a benchmark demonstration showing how a direct-to-consumer skincare launch can plan stills, motion, and ad design inside one studio production sprint—eliminating mismatched vendor visuals.',
    challenge:
      'New skincare launches frequently struggle with cold, sterile packshots that fail to stand out in paid social feeds, while editorial shoots lack the clarity required on product detail pages.',
    approach: [
      'Built a dual-unit lighting schematic capturing crisp e-commerce packshots alongside warm architectural travertine hero scenes.',
      'Shot simultaneous 16:9 launch film sequences and 9:16 hook-led reels demonstrating texture and routine steps.',
      'Translated raw selects into modular Meta and shopping creative layouts built for iterative A/B testing.',
    ],
    visuals: [
      {
        src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
        alt: 'Concept skincare hero bottle on travertine plinth',
        caption: 'Hero editorial product frame — natural side light',
      },
      {
        src: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80',
        alt: 'Concept minimalist skincare packaging arrangement',
        caption: 'Range consistency frame — e-commerce & launch banner',
      },
    ],
    chartTitle: 'Illustrative Target Model — Creative Output vs. Test Cadence (Placeholder)',
    chartSubtitle:
      'Sample chart structure ready for real campaign data once connected to backend analytics. Not an actual client result.',
    chartMetrics: [
      { label: 'Hero & E-comm Stills', value: '[Placeholder]', note: 'Replace with final SKU count' },
      { label: 'Video Cutdowns', value: '[Placeholder]', note: 'Replace with delivered reel count' },
      { label: 'Verified Campaign ROAS', value: '[Pending Data]', note: 'Populate post-launch' },
    ],
    chartData: [
      { period: 'Wk 1', baseline: 20, targetModel: 28 },
      { period: 'Wk 2', baseline: 22, targetModel: 36 },
      { period: 'Wk 3', baseline: 24, targetModel: 48 },
      { period: 'Wk 4', baseline: 25, targetModel: 55 },
      { period: 'Wk 5', baseline: 26, targetModel: 68 },
      { period: 'Wk 6', baseline: 28, targetModel: 74 },
    ],
    relatedServices: [
      { label: 'Product & E-commerce Photography', to: '/services/photography-video/product-ecommerce-photography' },
      { label: 'Brand Films & Short-Form Reels', to: '/services/photography-video/brand-films-reels' },
      { label: 'Performance Ad & Social Creatives', to: '/services/creative-design/ad-social-creatives' },
    ],
  },
  {
    slug: 'solis-audio-campaign-system',
    title: 'Acoustic Hardware Brand & Paid System',
    clientName: 'Solis Audio (Concept Brand)',
    isConceptWork: true,
    category: 'Creative Design',
    categorySlug: 'creative-design',
    servicesUsed: [
      'Brand Identity & Visual Systems',
      'Performance Ad & Social Creatives',
      'Google, Microsoft & Meta Ads',
    ],
    shortDescription:
      'Concept visual identity, studio hardware photography direction, and full-funnel paid acquisition creative template architecture.',
    thumbnail:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist studio wireless headphones commercial shot',
    overview:
      'This Concept Work showcases how sharp industrial product direction pairs with disciplined brand identity rules and performance ad testing across Meta, YouTube, and Shopping.',
    challenge:
      'Consumer electronics brands often compete solely on discount banners, eroding perceived engineering quality and compressing margins during peak retail periods.',
    approach: [
      'Developed a calm, high-contrast navy, slate, and crisp white identity system highlighting craftsmanship and acoustic detail.',
      'Structured modular ad frames tailored for comparison hooks, feature callouts, and seasonal retail events.',
      'Outlined a Google Shopping and Meta remarketing sequence keeping creative consistent from feed impression to landing page.',
    ],
    visuals: [
      {
        src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
        alt: 'Concept commercial hardware studio shot',
        caption: 'Flagship hardware silhouette — clean light-grey studio seamless',
      },
      {
        src: 'https://images.unsplash.com/photo-1546435770-a3e426bf4722?auto=format&fit=crop&w=1200&q=80',
        alt: 'Concept audio detail close-up frame',
        caption: 'Detail crop engineered for ad feature callouts',
      },
    ],
    chartTitle: 'Illustrative Target Model — Funnel Efficiency Framework (Placeholder)',
    chartSubtitle:
      'Placeholder visualization demonstrating how live paid media metrics display inside this template. Not real client performance.',
    chartMetrics: [
      { label: 'Ad Format Variants', value: '[Placeholder]', note: 'Replace with active creatives' },
      { label: 'Target CPA Model', value: '[Placeholder]', note: 'Set during Discovery' },
      { label: 'Live Return Metric', value: '[Pending Data]', note: 'Connect ad API / CSV' },
    ],
    chartData: [
      { period: 'M1', baseline: 32, targetModel: 35 },
      { period: 'M2', baseline: 34, targetModel: 44 },
      { period: 'M3', baseline: 33, targetModel: 52 },
      { period: 'M4', baseline: 35, targetModel: 61 },
      { period: 'M5', baseline: 36, targetModel: 69 },
      { period: 'M6', baseline: 38, targetModel: 79 },
    ],
    relatedServices: [
      { label: 'Brand Identity & Visual Systems', to: '/services/creative-design/brand-identity' },
      { label: 'Performance Ad & Social Creatives', to: '/services/creative-design/ad-social-creatives' },
      { label: 'Google, Microsoft & Meta Ads', to: '/services/paid-media/google-meta-ads' },
    ],
  },
  {
    slug: 'nordic-cloud-search-architecture',
    title: 'B2B Search, AI Discovery & Analytics Blueprint',
    clientName: 'Kestrel Systems (Concept Brand)',
    isConceptWork: true,
    category: 'Search Marketing',
    categorySlug: 'search-marketing',
    servicesUsed: [
      'Technical & E-commerce SEO',
      'AI Search (GEO & AEO)',
      'Analytics, Tracking & CRO',
    ],
    shortDescription:
      'A concept B2B enterprise growth blueprint uniting technical SEO hygiene, answer-ready content hubs, tracking verification, and executive dashboard design.',
    thumbnail:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern corporate glass architecture representing enterprise B2B brand',
    overview:
      'Built to illustrate our approach for B2B software and corporate service organisations seeking durable organic pipeline, clear AI search representation, and trustworthy conversion attribution.',
    challenge:
      'Enterprise sites routinely publish fragmented blog posts while neglecting crawl health, commercial comparison pages, and clean CRM-to-analytics event tracking.',
    approach: [
      'Mapped a clean pillar-and-cluster site hierarchy connecting solution pages, industry use cases, and structured FAQs.',
      'Defined JSON-LD schema patterns and concise factual summaries tailored for GEO/AEO citation readiness.',
      'Architected a unified GA4, GTM, and CRM lead-stage reporting view to replace disconnected spreadsheet summaries.',
    ],
    visuals: [
      {
        src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        alt: 'Modern architectural headquarters facade',
        caption: 'Corporate editorial visual direction',
      },
      {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Digital dashboard and search planning workspace',
        caption: 'Executive search & pipeline reporting framework',
      },
    ],
    chartTitle: 'Illustrative Target Model — Indexed Visibility Trajectory (Placeholder)',
    chartSubtitle:
      'Conceptual curve illustrating how quarterly SEO and CRO milestones are tracked. Replace with verified Search Console data for live studies.',
    chartMetrics: [
      { label: 'Core Technical Fixes', value: '[Placeholder]', note: 'Tracked via dev backlog' },
      { label: 'Qualified Demo Lift', value: '[Pending Data]', note: 'Populated from CRM' },
      { label: 'GEO Readiness Score', value: '[Placeholder]', note: 'Audited quarterly' },
    ],
    chartData: [
      { period: 'Q1', baseline: 18, targetModel: 24 },
      { period: 'Q2', baseline: 20, targetModel: 39 },
      { period: 'Q3', baseline: 21, targetModel: 58 },
      { period: 'Q4', baseline: 23, targetModel: 76 },
    ],
    relatedServices: [
      { label: 'Technical & E-commerce SEO', to: '/services/search-marketing/technical-seo' },
      { label: 'AI Search (GEO & AEO)', to: '/services/search-marketing/ai-search-geo-aeo' },
      { label: 'Analytics, Tracking & CRO', to: '/services/data-growth/analytics-tracking-cro' },
    ],
  },
  {
    slug: 'atelier-roast-editorial-suite',
    title: 'Hospitality Content & Editorial Social Engine',
    clientName: 'Atelier Roast (Concept Brand)',
    isConceptWork: true,
    category: 'Social and Content',
    categorySlug: 'social-content',
    servicesUsed: [
      'Social Media Management & Campaigns',
      'Photography and Video',
      'Brand Films & Short-Form Reels',
    ],
    shortDescription:
      'A concept café and specialty coffee content system combining minimalist food photography, vertical reel storytelling, and structured monthly publishing calendars.',
    thumbnail:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Editorial specialty coffee table shoot in crisp daylight',
    overview:
      'Created as a demonstration for hospitality, food, and lifestyle brands seeking a calm, elevated visual presence backed by repeatable monthly content workflows.',
    challenge:
      'Independent hospitality brands often post ad-hoc phone snapshots that under-represent the actual craft, atmosphere, and product quality experienced in person.',
    approach: [
      'Art-directed natural daylight table scenes highlighting textures, pour rituals, and minimalist ceramics.',
      'Paired quarterly half-day shoots with a structured 30-day calendar mixing reels, carousels, and community storytelling.',
      'Designed opt-in email and WhatsApp launch templates for seasonal menu drops and bean subscriptions.',
    ],
    visuals: [
      {
        src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
        alt: 'Minimalist coffee editorial table photography',
        caption: 'Seasonal menu editorial flat-lay',
      },
      {
        src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
        alt: 'Specialty espresso pour moment',
        caption: 'Motion-ready vertical pour sequence frame',
      },
    ],
    chartTitle: 'Illustrative Target Model — Editorial Consistency Cadence (Placeholder)',
    chartSubtitle:
      'Sample placeholder graphic illustrating monthly social engagement reporting layout. Not actual client data.',
    chartMetrics: [
      { label: 'Monthly Assets', value: '[Placeholder]', note: 'Replace with retainer scope' },
      { label: 'Avg. Reel Completion', value: '[Pending Data]', note: 'Populate from insights' },
      { label: 'Email List Growth', value: '[Pending Data]', note: 'Opt-in subscribers' },
    ],
    chartData: [
      { period: 'Jan', baseline: 15, targetModel: 22 },
      { period: 'Feb', baseline: 17, targetModel: 31 },
      { period: 'Mar', baseline: 18, targetModel: 43 },
      { period: 'Apr', baseline: 20, targetModel: 54 },
      { period: 'May', baseline: 21, targetModel: 63 },
      { period: 'Jun', baseline: 22, targetModel: 72 },
    ],
    relatedServices: [
      { label: 'Social Media Management & Campaigns', to: '/services/social-content/social-media-management' },
      { label: 'Brand Films & Short-Form Reels', to: '/services/photography-video/brand-films-reels' },
      { label: 'Product & E-commerce Photography', to: '/services/photography-video/product-ecommerce-photography' },
    ],
  },
];

export function getWorkBySlug(slug) {
  return workProjects.find((item) => item.slug === slug);
}
