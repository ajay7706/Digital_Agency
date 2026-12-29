/**
 * Sample / Demo Portfolio Projects covering all 7 required project categories:
 * Website, E-commerce, SaaS, Web Applications, Mobile Applications,
 * Dashboards & Analytics, AI & Automation.
 *
 * IMPORTANT: No fake clients, reviews, or fabricated statistics are claimed.
 * Every entry is explicitly labelled as a "Sample / Demo Project".
 */

export const workCategories = [
  'All',
  'Website',
  'E-commerce',
  'SaaS',
  'Web Applications',
  'Mobile Applications',
  'Dashboards & Analytics',
  'AI & Automation',
];

export const workProjects = [
  {
    slug: 'atlas-corporate-web-platform',
    title: 'Multi-Region Corporate Web Platform',
    clientName: 'Atlas Industrial Group (Sample / Demo)',
    isSample: true,
    category: 'Website',
    serviceCategorySlug: 'technology-development',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Node.js'],
    shortDescription:
      'Sample international B2B website architecture built for fast Core Web Vitals, structured service discovery, regional enquiry routing, and technical SEO readiness.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern corporate architecture representing an international B2B web platform',
    overview:
      'A demonstration blueprint illustrating how multi-market enterprises structure fast corporate websites combining clean navigation, CMS flexibility, and high-intent enquiry funnels.',
    problem:
      'Legacy brochure websites often suffer from slow mobile load times, confusing service menus, and weak international lead qualification.',
    solution:
      'Architected a modular component-driven platform with clean URL hierarchy, lazy-loaded media, structured schema templates, and timezone-aware consultation CTAs.',
    designApproach:
      'Deep navy and crisp blue corporate hierarchy with generous whitespace, scannable proof blocks, and high-contrast accessible typography.',
    features: [
      'Modular mega menu & structured service architecture',
      'Mobile-first responsive layouts across breakpoints',
      'Technical SEO schema & fast asset delivery',
      'International enquiry routing with country codes',
    ],
    resultsNote:
      'Sample / Demo Project — verified client metrics are intentionally omitted until approved live case studies are added.',
    chartData: [
      { period: 'Phase 1', baseline: 25, targetModel: 38 },
      { period: 'Phase 2', baseline: 28, targetModel: 52 },
      { period: 'Phase 3', baseline: 30, targetModel: 66 },
      { period: 'Phase 4', baseline: 32, targetModel: 80 },
    ],
    relatedServices: [
      { label: 'Website Development', to: '/services/technology-development/website-development' },
      { label: 'UI/UX & Product Design', to: '/services/technology-development/ui-ux-product-design' },
      { label: 'SEO', to: '/services/digital-growth-marketing/seo' },
    ],
  },
  {
    slug: 'kanso-commerce-shopify-store',
    title: 'Headless E-commerce & Shopify Growth Storefront',
    clientName: 'Kanso Living (Sample / Demo)',
    isSample: true,
    category: 'E-commerce',
    serviceCategorySlug: 'technology-development',
    technologies: ['Shopify', 'React', 'Meta Ads', 'Google Ads'],
    shortDescription:
      'Sample direct-to-consumer storefront engineered for rapid collection filtering, streamlined mobile checkout UX, and integrated paid shopping conversion tracking.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean modern online checkout and e-commerce storefront workspace',
    overview:
      'Demonstrates our combined Shopify engineering and E-commerce Growth Team approach—connecting storefront speed directly with paid media feed accuracy and retention journeys.',
    problem:
      'High mobile drop-offs caused by heavy theme apps, slow product filters, and inconsistent conversion tracking between storefront and ad platforms.',
    solution:
      'Streamlined theme architecture with clean product detail layouts, sticky mobile cart drawer, structured product schema, and server-side conversion tracking readiness.',
    designApproach:
      'Calm product-first grids with clear pricing hierarchy, trust badges, shipping clarity, and thumb-friendly mobile filter sheets.',
    features: [
      'Optimised Shopify storefront & collection filters',
      'Streamlined cart drawer & checkout handoff UX',
      'Google Merchant Center feed structure readiness',
      'CRO experiment slots for PDP & bundle testing',
    ],
    resultsNote:
      'Sample / Demo Project — live revenue, ROAS, and conversion figures will replace this note for approved client launches.',
    chartData: [
      { period: 'Wk 1', baseline: 22, targetModel: 28 },
      { period: 'Wk 2', baseline: 24, targetModel: 39 },
      { period: 'Wk 3', baseline: 25, targetModel: 51 },
      { period: 'Wk 4', baseline: 27, targetModel: 64 },
    ],
    relatedServices: [
      { label: 'Shopify Development', to: '/services/technology-development/shopify-development' },
      { label: 'E-commerce Growth Team', to: '/services/growth-teams/ecommerce-growth-team' },
      { label: 'Conversion Rate Optimization', to: '/services/digital-growth-marketing/conversion-rate-optimization' },
    ],
  },
  {
    slug: 'pulseboard-saas-platform',
    title: 'B2B SaaS Onboarding & Billing Platform',
    clientName: 'PulseBoard SaaS (Sample / Demo)',
    isSample: true,
    category: 'SaaS',
    serviceCategorySlug: 'technology-development',
    technologies: ['React', 'Node.js', 'MongoDB', 'Cloud Hosting'],
    shortDescription:
      'Sample multi-tenant SaaS application architecture featuring clean dashboard navigation, guided onboarding, role-based views, and growth telemetry hooks.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean SaaS product dashboard interface on a modern display',
    overview:
      'Showcases how our software engineers and SaaS Growth Team structure activation-focused product interfaces paired with marketing landing systems.',
    problem:
      'Early-stage SaaS products often lose trial users during confusing first-run setup while lacking event telemetry to diagnose drop-offs.',
    solution:
      'Built a clean workspace shell with modular widgets, guided setup checklists, REST-ready API layering, and structured product event tracking.',
    designApproach:
      'Light enterprise UI with crisp borders, restrained blue highlights, clear empty states, and readable data tables.',
    features: [
      'Modular React dashboard & navigation shell',
      'Guided multi-step user onboarding flow',
      'Role-ready MongoDB & Node.js schema blueprint',
      'Integrated analytics event taxonomy hooks',
    ],
    resultsNote:
      'Sample / Demo Project — placeholder blueprint demonstrating architecture and UI capability only.',
    chartData: [
      { period: 'M1', baseline: 18, targetModel: 26 },
      { period: 'M2', baseline: 20, targetModel: 41 },
      { period: 'M3', baseline: 22, targetModel: 57 },
      { period: 'M4', baseline: 23, targetModel: 73 },
    ],
    relatedServices: [
      { label: 'Web & Software Development', to: '/services/technology-development/web-software-development' },
      { label: 'SaaS Growth Team', to: '/services/growth-teams/saas-growth-team' },
      { label: 'Cloud Hosting', to: '/services/cloud-security-support/cloud-hosting' },
    ],
  },
  {
    slug: 'fieldflow-operations-web-app',
    title: 'Client & Operations Workflow Web App',
    clientName: 'FieldFlow Ops (Sample / Demo)',
    isSample: true,
    category: 'Web Applications',
    serviceCategorySlug: 'technology-development',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    shortDescription:
      'Sample internal web application replacing manual spreadsheets with structured task queues, status tracking, approvals, and automated notifications.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Web application interface displayed on a laptop desk setup',
    overview:
      'Designed to demonstrate custom business web applications built for distributed service teams managing approvals, documents, and SLA deadlines.',
    problem:
      'Operations teams relying on scattered email threads and spreadsheets lose visibility over pending approvals and overdue tasks.',
    solution:
      'Created a centralised web workspace pattern with filterable status boards, audit-friendly approval logs, and API-ready database structure.',
    designApproach:
      'Utility-focused layout prioritising scan speed, crisp table density, clear status pills, and accessible keyboard navigation.',
    features: [
      'Filterable queues & structured request forms',
      'Approval workflow states & activity timeline',
      'Document metadata & notification triggers',
      'Responsive tablet & desktop operator views',
    ],
    resultsNote:
      'Sample / Demo Project — live time-saved figures omitted until verified client deployment.',
    chartData: [
      { period: 'Q1', baseline: 35, targetModel: 44 },
      { period: 'Q2', baseline: 36, targetModel: 59 },
      { period: 'Q3', baseline: 37, targetModel: 71 },
      { period: 'Q4', baseline: 38, targetModel: 84 },
    ],
    relatedServices: [
      { label: 'Web & Software Development', to: '/services/technology-development/web-software-development' },
      { label: 'Database Management', to: '/services/cloud-security-support/database-management' },
      { label: 'Business Automation', to: '/services/data-ai-automation/business-automation' },
    ],
  },
  {
    slug: 'medicare-patient-mobile-app',
    title: 'Cross-Platform Booking & Health Companion App',
    clientName: 'CarePath Health (Sample / Demo)',
    isSample: true,
    category: 'Mobile Applications',
    serviceCategorySlug: 'technology-development',
    technologies: ['React', 'UI/UX Design', 'Node.js', 'Cloud Security'],
    shortDescription:
      'Sample mobile-first patient app UX covering clinic discovery, slot booking, reminders, and secure document access across iOS and Android flows.',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Smartphone displaying clean modern mobile application interface',
    overview:
      'Illustrates our mobile application UX and engineering approach for healthcare, wellness, and service businesses serving mobile-first users.',
    problem:
      'Users drop off when booking flows require repetitive form entry, small tap targets, or unclear appointment confirmation steps.',
    solution:
      'Designed concise step-by-step booking screens, clear appointment summaries, accessible contrast ratios, and push/SMS reminder hooks.',
    designApproach:
      'Large touch targets, soft calm blues, minimal visual noise, and transparent privacy cues on every data screen.',
    features: [
      'Guided clinic & specialist discovery UX',
      'Timezone-safe booking & rescheduling flows',
      'Accessible typography & high-contrast states',
      'API-ready authentication & notification specs',
    ],
    resultsNote:
      'Sample / Demo Project — placeholder mobile concept only; not a deployed hospital client app.',
    chartData: [
      { period: 'Step 1', baseline: 30, targetModel: 40 },
      { period: 'Step 2', baseline: 31, targetModel: 54 },
      { period: 'Step 3', baseline: 33, targetModel: 68 },
      { period: 'Step 4', baseline: 34, targetModel: 79 },
    ],
    relatedServices: [
      { label: 'Mobile App Development', to: '/services/technology-development/mobile-app-development' },
      { label: 'UI/UX & Product Design', to: '/services/technology-development/ui-ux-product-design' },
      { label: 'Website Security', to: '/services/cloud-security-support/website-security' },
    ],
  },
  {
    slug: 'execpulse-powerbi-analytics-suite',
    title: 'Executive Revenue & Marketing BI Dashboard',
    clientName: 'NorthStar Retail (Sample / Demo)',
    isSample: true,
    category: 'Dashboards & Analytics',
    serviceCategorySlug: 'data-ai-automation',
    technologies: ['Power BI', 'Python', 'MongoDB', 'Data Analytics'],
    shortDescription:
      'Sample multi-channel analytics dashboard uniting sales pipeline, ad spend, regional revenue, and retention cohorts into one decision-ready view.',
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Executive analytics charts and business intelligence data reporting view',
    overview:
      'Demonstrates how our Data Analytics & BI practice transforms fragmented ad, CRM, and ERP exports into clean leadership reporting.',
    problem:
      'Executives spend hours reconciling inconsistent spreadsheets across finance, marketing, and regional sales teams every week.',
    solution:
      'Defined clean ETL data models, standardised KPI definitions, and built interactive Power BI visual templates segmented by region and channel.',
    designApproach:
      'High-clarity executive scorecards prioritising exception alerts, period-over-period comparisons, and uncluttered blue/navy charts.',
    features: [
      'Unified KPI dictionary & clean data model',
      'Regional & channel drill-down filters',
      'Automated scheduled refresh architecture',
      'Cohort, CAC, and funnel visual views',
    ],
    resultsNote:
      'Sample / Demo Project — chart values represent illustrative template data only.',
    chartData: [
      { period: 'Jan', baseline: 28, targetModel: 34 },
      { period: 'Feb', baseline: 30, targetModel: 48 },
      { period: 'Mar', baseline: 31, targetModel: 62 },
      { period: 'Apr', baseline: 33, targetModel: 76 },
    ],
    relatedServices: [
      { label: 'Data Analytics & Business Intelligence', to: '/services/data-ai-automation/data-analytics-business-intelligence' },
      { label: 'SaaS Growth & AI Operations', to: '/services/data-ai-automation/saas-growth-ai-operations' },
      { label: 'Google Ads', to: '/services/digital-growth-marketing/google-ads' },
    ],
  },
  {
    slug: 'workflowai-automation-engine',
    title: 'AI Lead Qualification & Business Automation Suite',
    clientName: 'Meridian Advisory (Sample / Demo)',
    isSample: true,
    category: 'AI & Automation',
    serviceCategorySlug: 'data-ai-automation',
    technologies: ['Python', 'AI Tools', 'Node.js', 'Automation'],
    shortDescription:
      'Sample AI-assisted workflow routing enquiries, summarising project briefs, updating CRM records, and automating follow-up reminders with human QA.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abstract blue and navy network visualising AI and workflow automation',
    overview:
      'Shows how our AI & Automation engineers remove repetitive manual intake tasks while keeping team members in control of every client reply.',
    problem:
      'Slow manual triage across web forms, email, and WhatsApp causes promising international leads to wait too long for a meaningful response.',
    solution:
      'Mapped an automated pipeline using structured webhooks, Python/AI brief summarisation, priority tagging, and instant Slack/CRM alerts.',
    designApproach:
      'Clean operational transparency: every automated step logs clear audit trails, fallback error alerts, and human approval gates.',
    features: [
      'Structured brief enrichment & priority tagging',
      'CRM, email, and Slack/WhatsApp webhook flows',
      'Audit logs & human-in-the-loop review steps',
      'Modular Python & Node.js orchestration',
    ],
    resultsNote:
      'Sample / Demo Project — live lead velocity and hours-saved metrics populated only on real client engagements.',
    chartData: [
      { period: 'Wk 1', baseline: 20, targetModel: 35 },
      { period: 'Wk 2', baseline: 21, targetModel: 53 },
      { period: 'Wk 3', baseline: 22, targetModel: 69 },
      { period: 'Wk 4', baseline: 23, targetModel: 82 },
    ],
    relatedServices: [
      { label: 'AI & Machine Learning', to: '/services/data-ai-automation/ai-machine-learning' },
      { label: 'Business Automation', to: '/services/data-ai-automation/business-automation' },
      { label: 'AI Operations Team', to: '/services/growth-teams/ai-operations-team' },
    ],
  },
];

export function getWorkBySlug(slug) {
  return workProjects.find((item) => item.slug === slug);
}
