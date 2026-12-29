/**
 * Exact 9 Industries required by the redesign brief.
 */

export const industries = [
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: 'HeartPulse',
    shortDescription:
      'Accessible patient portals, appointment-ready websites, local SEO, and privacy-conscious automation for clinics and health-tech teams.',
    challenges: [
      'Patients abandoning clunky mobile booking journeys.',
      'Low local visibility across regional search results.',
      'Manual appointment follow-ups slowing front-desk teams.',
    ],
    solutions: [
      'Fast, WCAG-friendly clinic & health-tech web platforms',
      'Local SEO and high-intent search acquisition',
      'Automated appointment reminders and CRM lead routing',
      'Secure cloud hosting, backups, and access governance',
    ],
    relatedCategorySlugs: ['technology-development', 'digital-growth-marketing', 'cloud-security-support'],
  },
  {
    slug: 'education',
    name: 'Education',
    icon: 'GraduationCap',
    shortDescription:
      'Admission funnels, LMS web applications, student analytics dashboards, and multi-region performance campaigns for institutions and EdTech.',
    challenges: [
      'Fragmented student enquiry data across forms and ads.',
      'Slow course pages hurting mobile conversion rates.',
      'Seasonal enrolment spikes overloading manual counsellors.',
    ],
    solutions: [
      'Custom web portals, LMS integrations, and mobile apps',
      'Admission lead generation via SEO, Google Ads, and Meta Ads',
      'Counsellor CRM workflows and enrolment automation',
      'Power BI cohort and marketing funnel dashboards',
    ],
    relatedCategorySlugs: ['technology-development', 'data-ai-automation', 'digital-growth-marketing'],
  },
  {
    slug: 'ecommerce-retail',
    name: 'E-commerce & Retail',
    icon: 'ShoppingBag',
    shortDescription:
      'Conversion-engineered Shopify & custom storefronts, dedicated E-commerce Growth Teams, paid shopping, CRO, and inventory analytics.',
    challenges: [
      'Rising customer acquisition costs squeezing product margins.',
      'Checkout friction lowering mobile order completion.',
      'Disjointed product, marketing, and retention reporting.',
    ],
    solutions: [
      'Shopify, custom Next.js storefronts, and mobile commerce apps',
      'Dedicated E-commerce Growth Team execution',
      'Google Shopping, Meta Ads, SEO, and CRO testing',
      'BI dashboards unifying ROAS, LTV, and repeat purchase trends',
    ],
    relatedCategorySlugs: ['technology-development', 'growth-teams', 'digital-growth-marketing'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    icon: 'Building2',
    shortDescription:
      'Property showcase platforms, interactive lead qualification, geo-targeted ad funnels, and CRM automation for developers and brokerages.',
    challenges: [
      'High volume of unqualified enquiries wasting sales time.',
      'Slow property listing pages with heavy unoptimised media.',
      'Poor visibility into which ad channel produces site visits.',
    ],
    solutions: [
      'High-speed listing websites and interactive map search UX',
      'Hyper-local Google Ads, Meta lead forms, and regional SEO',
      'Automated lead qualification and WhatsApp/CRM handoff',
      'Executive pipeline dashboards tracking cost per qualified visit',
    ],
    relatedCategorySlugs: ['technology-development', 'digital-growth-marketing', 'data-ai-automation'],
  },
  {
    slug: 'finance',
    name: 'Finance',
    icon: 'Landmark',
    shortDescription:
      'Trust-first corporate websites, BI reporting, secure cloud architecture, and qualified B2B/B2C lead generation for FinTech and advisory firms.',
    challenges: [
      'Complex financial products explained with unclear UX.',
      'Strict expectations around website security and uptime.',
      'Competitive paid search CPCs demanding sharp funnel hygiene.',
    ],
    solutions: [
      'Credible, fast corporate and FinTech product UI/UX',
      'High-intent SEO, Google Ads, and conversion optimisation',
      'Automated analytics pipelines and executive BI dashboards',
      'Hardened cloud hosting, deployment checks, and database security',
    ],
    relatedCategorySlugs: ['cloud-security-support', 'data-ai-automation', 'technology-development'],
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & Technology',
    icon: 'Cpu',
    shortDescription:
      'Scalable product websites, React/Node/Python engineering, dedicated SaaS Growth Teams, AI operations, and full-funnel demand generation.',
    challenges: [
      'Marketing sites unable to ship landing pages quickly.',
      'Disconnected product telemetry and acquisition attribution.',
      'Scaling demos and self-serve trials efficiently worldwide.',
    ],
    solutions: [
      'React/Next.js marketing sites, web apps, and UI/UX systems',
      'Dedicated SaaS Growth Team & AI Operations Team',
      'Technical SEO, paid acquisition, and trial-to-paid CRO',
      'Data warehouses, Power BI reporting, and workflow automation',
    ],
    relatedCategorySlugs: ['growth-teams', 'data-ai-automation', 'technology-development'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    icon: 'Briefcase',
    shortDescription:
      'Authority-building digital presence, consultation funnels, CRM automation, and B2B lead generation for consultancies, legal, and agencies.',
    challenges: [
      'Outdated sites failing to reflect firm expertise globally.',
      'Reliance on referrals without predictable inbound demand.',
      'Manual proposal, intake, and client follow-up steps.',
    ],
    solutions: [
      'Executive corporate websites and consultation booking flows',
      'Search visibility (SEO), LinkedIn/Google Ads, and lead gen',
      'Client intake automation and AI-assisted document workflows',
      'Ongoing maintenance, security, and technical support',
    ],
    relatedCategorySlugs: ['technology-development', 'digital-growth-marketing', 'data-ai-automation'],
  },
  {
    slug: 'startups',
    name: 'Startups',
    icon: 'Rocket',
    shortDescription:
      'MVP product builds, investor-ready UI/UX, rapid launch infrastructure, AI integrations, and lean growth sprints to validate traction fast.',
    challenges: [
      'Needing senior product execution without oversized payroll.',
      'Balancing rapid MVP iteration with reliable architecture.',
      'Finding repeatable acquisition channels on disciplined budgets.',
    ],
    solutions: [
      'MVP web & mobile apps with scalable Node.js/MongoDB backends',
      'Product UI/UX, clickable prototypes, and launch websites',
      'Embedded Growth Teams and lean paid/SEO validation sprints',
      'Cloud deployment setup, CI/CD, and analytics instrumentation',
    ],
    relatedCategorySlugs: ['technology-development', 'growth-teams', 'cloud-security-support'],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    icon: 'Factory',
    shortDescription:
      'B2B product catalogues, distributor portals, ERP/CRM automation, Power BI dashboards, and international SEO for industrial exporters.',
    challenges: [
      'Legacy brochure sites unable to capture global RFQ leads.',
      'Scattered dealer, inventory, and production reporting.',
      'Low organic discovery among international procurement teams.',
    ],
    solutions: [
      'Structured B2B catalogue websites and custom quote portals',
      'Global industrial SEO and high-intent Google Ads campaigns',
      'Power BI operational dashboards and process automation',
      'Reliable cloud infrastructure, backups, and support SLAs',
    ],
    relatedCategorySlugs: ['data-ai-automation', 'technology-development', 'cloud-security-support'],
  },
];

export function getIndustryBySlug(slug) {
  return industries.find((ind) => ind.slug === slug);
}
