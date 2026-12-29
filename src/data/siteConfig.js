/**
 * Central site configuration — replace placeholder contact/brand details before launch.
 * Ready to be driven from a Node.js / Express.js CMS API later.
 */
export const siteConfig = {
  brandName: 'Vantage North',
  brandTagline: 'Digital Growth & Technology Agency',
  logoSubtitle: 'Global Digital Partner',
  headline: 'Engineering Digital Growth for Ambitious Global Brands.',
  subheadline:
    'We design, build, automate, and scale websites, software, AI systems, and performance marketing for businesses across India, USA, UK, Canada, Australia, and UAE.',
  primaryCta: {
    label: 'Get Started',
    to: '/contact',
  },
  secondaryCta: {
    label: 'Book a Call',
    to: '/book-a-call',
  },
  description:
    'An international Digital Growth & Technology Agency uniting full-stack engineering, Data & AI automation, dedicated growth teams, performance marketing, and reliable cloud support under one roof.',
  contact: {
    email: 'hello@agency-placeholder.com',
    phone: '+91 98000 00000 [Placeholder]',
    whatsappNumber: '919800000000',
    whatsappDisplay: '+91 98000 00000 [Placeholder]',
    addressLine1: 'Global Delivery Desk — India & International',
    addressLine2: '[Replace with Registered Office Address]',
    hours: 'Mon – Fri · IST, GMT, EST & GST Overlap Windows',
  },
  regionsServed: ['India', 'USA', 'UK', 'Canada', 'Australia', 'UAE', 'Europe & Singapore'],
  socials: [
    { label: 'LinkedIn', href: '#linkedin-placeholder' },
    { label: 'X / Twitter', href: '#x-placeholder' },
    { label: 'GitHub', href: '#github-placeholder' },
    { label: 'YouTube', href: '#youtube-placeholder' },
  ],
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services', dropdownType: 'services' },
    { label: 'Industries', to: '/industries', dropdownType: 'industries' },
    { label: 'Our Work', to: '/work' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Cookies Policy', to: '/cookies' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
  technologies: [
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Full-Stack Web' },
    { name: 'Node.js', category: 'Backend API' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Python', category: 'Data & AI' },
    { name: 'WordPress', category: 'CMS' },
    { name: 'Shopify', category: 'E-commerce' },
    { name: 'Power BI', category: 'Analytics' },
    { name: 'AI Tools', category: 'Automation & LLM' },
  ],
  whyChooseUs: [
    {
      title: 'Engineering & Growth Under One Roof',
      description:
        'Developers, AI engineers, UI/UX designers, and performance marketers collaborate inside one delivery roadmap instead of blaming disconnected vendors.',
      icon: 'Layers',
    },
    {
      title: 'Built for Global Markets & Timezones',
      description:
        'Clear async documentation, milestone demos, and overlapping communication hours serve teams seamlessly across India, USA, UK, Canada, Australia, and UAE.',
      icon: 'Globe2',
    },
    {
      title: 'Automation & Data First',
      description:
        'Every platform ships with clean analytics tracking, security hygiene, deployment automation, and measurable KPI structures from day one.',
      icon: 'BarChart3',
    },
    {
      title: 'Transparent Scopes & Honest Reporting',
      description:
        'No fake promises or inflated vanity metrics. You receive documented deliverables, staging previews, ownership of code and ad accounts, and plain-English updates.',
      icon: 'ShieldCheck',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Discovery & Consultation',
      summary:
        'We understand your business model, audience markets, current technical stack, bottlenecks, and commercial targets through structured stakeholder discovery.',
      deliverables: ['Requirement brief', 'Stack & channel audit', 'Initial scope & timeline'],
      communication: 'Kickoff call + written summary inside 24 business hours.',
      approval: 'Signed discovery notes and agreed project objectives.',
    },
    {
      number: '02',
      title: 'Strategy & Planning',
      summary:
        'We translate goals into an actionable architecture covering sitemap or product scope, tech stack, data tracking, growth roadmap, and sprint milestones.',
      deliverables: ['Technical architecture doc', 'Sprint & milestone plan', 'KPI & tracking blueprint'],
      communication: 'Dedicated Slack/email thread + shared milestone tracker.',
      approval: 'Formal sign-off on wireframes, tech stack, and milestone calendar.',
    },
    {
      number: '03',
      title: 'UI/UX & Design',
      summary:
        'Our product designers craft accessible, responsive interfaces, component systems, and clickable prototypes tailored for desktop and mobile conversion.',
      deliverables: ['Design system & tokens', 'Responsive Figma screens', 'Interactive prototype'],
      communication: 'Async walkthrough videos + live Figma review rounds.',
      approval: 'Structured revision cycle (typically 2 consolidated rounds per phase).',
    },
    {
      number: '04',
      title: 'Development',
      summary:
        'Engineering teams build clean, maintainable frontend, backend, e-commerce, automation, and AI workflows with version control and staging environments.',
      deliverables: ['Clean Git codebase', 'Staging preview URL', 'API, CMS & tracking build'],
      communication: 'Weekly sprint progress demos and staging link drops.',
      approval: 'Feature-complete review against agreed user stories.',
    },
    {
      number: '05',
      title: 'Testing & Quality Assurance',
      summary:
        'Comprehensive QA checks functionality, mobile responsiveness, browser compatibility, page speed, SEO foundations, security basics, and form reliability.',
      deliverables: ['Cross-device QA checklist', 'Performance & SEO audit', 'Security hygiene pass'],
      communication: 'Shared bug-tracking board with clear resolution priorities.',
      approval: 'Client User Acceptance Testing (UAT) sign-off before go-live.',
    },
    {
      number: '06',
      title: 'Launch & Deployment',
      summary:
        'Smooth production cutover covering cloud hosting setup, DNS/SSL verification, redirects, backups, analytics confirmation, and team handover documentation.',
      deliverables: ['Production deployment', 'SSL, backups & monitoring', 'Handover guide & training'],
      communication: 'Go-live runbook and real-time launch verification check.',
      approval: 'Post-launch smoke test confirmation across key flows.',
    },
    {
      number: '07',
      title: 'Growth & Ongoing Support',
      summary:
        'Post-launch retainers cover proactive maintenance, security patching, cloud monitoring, SEO, paid media, CRO testing, and dedicated growth team execution.',
      deliverables: ['SLA maintenance & updates', 'Performance reporting', 'Continuous optimisation sprints'],
      communication: 'Scheduled monthly review calls + ticketed technical support.',
      approval: 'Quarterly roadmap reprioritisation tied to real business metrics.',
    },
  ],
  countries: [
    { name: 'India', code: '+91', currency: 'INR (₹)' },
    { name: 'United States', code: '+1', currency: 'USD ($)' },
    { name: 'United Kingdom', code: '+44', currency: 'GBP (£)' },
    { name: 'Canada', code: '+1', currency: 'CAD ($)' },
    { name: 'Australia', code: '+61', currency: 'AUD ($)' },
    { name: 'United Arab Emirates', code: '+971', currency: 'AED' },
    { name: 'Singapore', code: '+65', currency: 'SGD ($)' },
    { name: 'Germany / Europe', code: '+49', currency: 'EUR (€)' },
    { name: 'Other Country', code: '+', currency: 'USD ($)' },
  ],
  currencies: ['USD ($)', 'INR (₹)', 'GBP (£)', 'CAD ($)', 'AUD ($)', 'AED', 'EUR (€)'],
  budgetRangesByCurrency: {
    'USD ($)': ['Under $3,000', '$3,000 – $10,000', '$10,000 – $25,000', '$25,000 – $60,000', '$60,000+ / Retainer'],
    'INR (₹)': ['Under ₹1.5L', '₹1.5L – ₹5L', '₹5L – ₹12L', '₹12L – ₹30L', '₹30L+ / Retainer'],
    'GBP (£)': ['Under £2,500', '£2,500 – £8,000', '£8,000 – £20,000', '£20,000 – £45,000', '£45,000+ / Retainer'],
    'CAD ($)': ['Under C$4,000', 'C$4,000 – C$12,000', 'C$12,000 – C$30,000', 'C$30,000 – C$75,000', 'C$75,000+ / Retainer'],
    'AUD ($)': ['Under A$4,500', 'A$4,500 – A$15,000', 'A$15,000 – A$35,000', 'A$35,000 – A$85,000', 'A$85,000+ / Retainer'],
    AED: ['Under AED 10k', 'AED 10k – 35k', 'AED 35k – 90k', 'AED 90k – 220k', 'AED 220k+ / Retainer'],
    'EUR (€)': ['Under €2,800', '€2,800 – €9,000', '€9,000 – €22,000', '€22,000 – €55,000', '€55,000+ / Retainer'],
  },
  timezones: [
    { value: 'Asia/Kolkata', label: 'IST (India Standard Time, UTC+5:30)' },
    { value: 'America/New_York', label: 'EST / EDT (US & Canada East)' },
    { value: 'America/Los_Angeles', label: 'PST / PDT (US & Canada West)' },
    { value: 'Europe/London', label: 'GMT / BST (United Kingdom)' },
    { value: 'Asia/Dubai', label: 'GST (UAE / Gulf, UTC+4)' },
    { value: 'Australia/Sydney', label: 'AEST / AEDT (Australia East)' },
    { value: 'Asia/Singapore', label: 'SGT (Singapore, UTC+8)' },
    { value: 'Europe/Berlin', label: 'CET / CEST (Central Europe)' },
  ],
  homeFaqs: [
    {
      question: 'Which countries and timezones do you work with?',
      answer:
        'We serve clients across India, the USA, UK, Canada, Australia, UAE, and Europe. Our delivery workflow pairs clear async updates with scheduled live calls during overlapping business hours.',
    },
    {
      question: 'Can we hire you for a single project or a dedicated Growth Team?',
      answer:
        'Both. Many clients start with a fixed-scope project—such as a website, Shopify store, BI dashboard, or AI workflow—and later expand into a monthly Growth Team retainer for ongoing engineering, SEO, ads, and operations.',
    },
    {
      question: 'Do we keep full ownership of our code, domains, and ad accounts?',
      answer:
        'Yes. You retain complete ownership of your source code repositories, cloud hosting, databases, analytics properties, and advertising accounts upon engagement and handover.',
    },
    {
      question: 'How are international projects billed and quoted?',
      answer:
        'Proposals can be structured in USD, INR, GBP, CAD, AUD, AED, or EUR depending on your entity location, with transparent milestone or monthly billing schedules.',
    },
    {
      question: 'Do you offer ongoing maintenance and cloud support after launch?',
      answer:
        'Yes. Our Cloud, Security & Support team covers managed deployments, database hygiene, security updates, uptime monitoring, and ongoing technical support under clear SLA plans.',
    },
  ],
};
