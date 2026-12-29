/**
 * Exact 5 Service Categories (A–E) for the Digital Growth & Technology Agency.
 * Obsolete photography, videography, reel making, video production, event, drone,
 * wedding, and product photography services have been completely removed.
 *
 * Notice clear differentiation:
 * - Category B "SaaS Growth & AI Operations" = technical systems, data pipelines, & automated ops infrastructure.
 * - Category C "SaaS Growth Team" & "AI Operations Team" = dedicated embedded cross-functional teams/pods executing weekly.
 */

export const serviceCategories = [
  {
    slug: 'technology-development',
    code: 'A',
    title: 'Technology & Development',
    shortTitle: 'Technology & Dev',
    icon: 'Code2',
    badge: 'Engineering & Product',
    shortDescription:
      'Custom websites, WordPress, Shopify, full-stack web software, mobile apps, and conversion-focused UI/UX design engineered to scale.',
    heroDescription:
      'From high-speed corporate websites and Shopify storefronts to custom React, Node.js, and mobile applications, we build reliable digital products tailored for global growth.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Software developer workspace building responsive web applications',
    services: [
      {
        slug: 'website-development',
        name: 'Website Development',
        summary: 'Fast, responsive, SEO-ready corporate and marketing websites built for conversion across devices.',
        problem: 'Slow, outdated websites weaken trust immediately and lose mobile visitors before they enquire.',
        solution: 'We engineer clean React/Next.js or modern CMS-powered sites optimised for Core Web Vitals, accessibility, and clear enquiry journeys.',
        included: ['Custom responsive page architecture', 'Speed & Core Web Vitals tuning', 'SEO-ready meta & schema structure', 'Secure enquiry & booking integration'],
        deliverables: ['Production-ready Git codebase', 'Staging QA environment', 'Responsive mobile & desktop build', 'Handover & editing documentation'],
      },
      {
        slug: 'wordpress-development',
        name: 'WordPress Development',
        summary: 'Custom, lightweight WordPress themes, clean block editing, plugin hygiene, and security-hardened CMS builds.',
        problem: 'Bloated page-builder templates slow down WordPress sites, break on updates, and create security vulnerabilities.',
        solution: 'We build modular, low-bloat WordPress experiences that give marketing teams easy publishing without sacrificing speed or stability.',
        included: ['Custom theme / block architecture', 'ACF / structured content setup', 'Performance caching & image optimisation', 'Hardened admin & backup configuration'],
        deliverables: ['Custom WordPress theme files', 'Editor training walkthrough', 'Staging-to-live migration', 'Core SEO & security checklist'],
      },
      {
        slug: 'shopify-development',
        name: 'Shopify Development',
        summary: 'Conversion-focused Shopify storefronts, custom sections, checkout UX refinement, and app-stack optimisation.',
        problem: 'Heavy third-party apps and clunky mobile product pages silently reduce add-to-cart and checkout completion.',
        solution: 'We craft fast Shopify themes with clean collection filters, streamlined cart drawers, and reliable marketing pixel integrations.',
        included: ['Store setup & custom Liquid sections', 'Mobile-first PDP & cart UX', 'Payment, shipping & tax configuration', 'GA4, Meta & Google Shopping tagging'],
        deliverables: ['Optimised Shopify theme', 'Configured collection & SKU structure', 'QA across checkout & mobile flows', 'Post-launch handover guide'],
      },
      {
        slug: 'web-software-development',
        name: 'Web & Software Development',
        summary: 'Full-stack SaaS products, client portals, admin panels, and custom business software built with React, Node.js, MongoDB, and Python.',
        problem: 'Off-the-shelf tools and spreadsheets break down when teams need tailored workflows, permissions, and integrations.',
        solution: 'We architect scalable APIs, clean databases, and intuitive web applications engineered for maintainability and future expansion.',
        included: ['System architecture & API design', 'React/Next.js frontend & Node.js/Python backend', 'MongoDB / relational schema modelling', 'Third-party payment, CRM & webhook integrations'],
        deliverables: ['Documented source repository', 'REST API specification', 'Database schema & deployment pipeline', 'UAT & technical handover docs'],
      },
      {
        slug: 'mobile-app-development',
        name: 'Mobile App Development',
        summary: 'Cross-platform iOS and Android applications focused on smooth onboarding, responsive UI, and secure API integration.',
        problem: 'Poor mobile UX, sluggish screens, and brittle sync logic cause rapid uninstalls after launch.',
        solution: 'We design and engineer reliable mobile apps connected cleanly to your web platform, cloud backend, and push notification services.',
        included: ['Product scoping & user flow mapping', 'Cross-platform mobile UI build', 'Backend API & auth integration', 'Device testing & store submission support'],
        deliverables: ['App source codebase', 'API integration layer', 'QA build previews (iOS/Android)', 'Deployment checklist & store prep'],
      },
      {
        slug: 'ui-ux-product-design',
        name: 'UI/UX & Product Design',
        summary: 'Research-led wireframes, accessible design systems, Figma prototypes, and conversion-focused web and SaaS interfaces.',
        problem: 'Feature-rich software and websites still underperform when users feel confused, overwhelmed, or unsure what to click next.',
        solution: 'We create structured, high-contrast UI systems in Figma that align visual polish with effortless user journeys.',
        included: ['User journey & information architecture', 'Low-fidelity wireframes & clickable flows', 'Scalable Figma design tokens & components', 'Desktop & mobile developer handoff specs'],
        deliverables: ['Master Figma project file', 'Interactive review prototype', 'Component & typography guidelines', 'Responsive breakpoint annotations'],
      },
    ],
    problemsWeSolve: [
      {
        title: 'Slow, outdated digital platforms losing global buyers',
        description: 'We replace fragile templates with clean, responsive, high-speed engineering tuned for Core Web Vitals and trust.',
      },
      {
        title: 'Disconnected websites, apps, and business software',
        description: 'Structured APIs and clean database architecture connect your marketing front-end smoothly to CRM, billing, and operations.',
      },
      {
        title: 'Unmaintainable codebases blocking future features',
        description: 'Modular React, Next.js, Node.js, Shopify, and WordPress standards make future upgrades predictable and safe.',
      },
    ],
    deliverables: [
      'Documented architecture & Figma prototypes',
      'Clean version-controlled Git repositories',
      'Responsive desktop, tablet & mobile builds',
      'Cross-browser QA & staging approval links',
      'Deployment, handover & team walkthrough guides',
      'Clean analytics & SEO foundation readiness',
    ],
    relatedWorkSlugs: ['atlas-corporate-web-platform', 'kanso-commerce-shopify-store', 'pulseboard-saas-platform'],
    faqs: [
      {
        question: 'Which stack do you recommend for our website or software?',
        answer: 'We match the stack to your goals: Shopify for e-commerce, WordPress for lightweight editorial CMS teams, and React/Next.js + Node.js/MongoDB or Python for custom web apps and SaaS.',
      },
      {
        question: 'Do we receive full source code ownership after completion?',
        answer: 'Yes. All custom repositories, cloud setups, and Figma design files belong to your company upon project completion.',
      },
    ],
  },
  {
    slug: 'data-ai-automation',
    code: 'B',
    title: 'Data, AI & Automation',
    shortTitle: 'Data, AI & Auto',
    icon: 'BrainCircuit',
    badge: 'Intelligence & Systems',
    shortDescription:
      'Power BI dashboards, practical AI/ML solutions, automated business workflows, and technical SaaS & AI operations infrastructure.',
    heroDescription:
      'Turn scattered data and repetitive manual tasks into reliable automated systems—built with Power BI, Python, modern APIs, and auditable AI tooling.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Executive business intelligence dashboard and AI data workflow display',
    services: [
      {
        slug: 'data-analytics-business-intelligence',
        name: 'Data Analytics & Business Intelligence',
        summary: 'Clean ETL pipelines, KPI governance, and executive Power BI dashboards unifying sales, marketing, and operations.',
        problem: 'Teams waste hours reconciling conflicting spreadsheets instead of making timely commercial decisions.',
        solution: 'We model your data cleanly and build interactive dashboards giving founders and managers one reliable source of truth.',
        included: ['Data source audit & KPI dictionary', 'Automated ETL / cleaning pipelines', 'Interactive Power BI / BI dashboards', 'Regional, cohort & channel drill-downs'],
        deliverables: ['Live BI dashboard suite', 'Data model documentation', 'Scheduled refresh setup', 'Executive walkthrough session'],
      },
      {
        slug: 'ai-machine-learning',
        name: 'AI & Machine Learning',
        summary: 'Practical, business-grounded AI copilots, document processing, classification models, and LLM integrations.',
        problem: 'Hype-driven AI experiments fail when disconnected from clean data, privacy safeguards, and real workflows.',
        solution: 'We scope narrow, high-ROI AI and Python ML implementations equipped with evaluation checks and human review gates.',
        included: ['Use-case feasibility & data readiness audit', 'LLM / API integration & prompt pipelines', 'RAG knowledge search & document extraction', 'Quality evaluation & safety guardrails'],
        deliverables: ['Working AI service / API module', 'Prompt & evaluation documentation', 'Integration runbook', 'Monitoring & cost-control notes'],
      },
      {
        slug: 'business-automation',
        name: 'Business Automation',
        summary: 'End-to-end CRM, lead routing, invoicing, Slack/WhatsApp, and reporting automations that remove manual bottlenecks.',
        problem: 'Repetitive copy-paste handoffs slow down customer responses and introduce avoidable human error.',
        solution: 'We connect your forms, CRM, email, databases, and internal alerts using reliable webhook and API automation flows.',
        included: ['Workflow mapping & bottleneck audit', 'CRM, email & webhook orchestration', 'Error handling & retry alerts', 'Automated reporting & internal digests'],
        deliverables: ['Live documented automation flows', 'Architecture diagram & credentials handover', 'Failure-alert configuration', 'Team SOP documentation'],
      },
      {
        slug: 'saas-growth-ai-operations',
        name: 'SaaS Growth & AI Operations',
        summary: 'Technical infrastructure project: connecting product telemetry, CRM attribution, automated onboarding triggers, and AI-assisted ops pipelines.',
        problem: 'SaaS platforms lose growth leverage when product usage signals, billing data, and customer ops remain isolated in separate tools.',
        solution: 'Unlike an ongoing retainer pod (see Category C), this systems-focused service designs and engineers the technical data, telemetry, and AI automation backbone itself.',
        included: ['Product-to-CRM telemetry architecture', 'Automated trial & churn-risk triggers', 'AI-assisted support & brief enrichment pipelines', 'Unified MRR, CAC & activation data views'],
        deliverables: ['Telemetry & event taxonomy blueprint', 'Live automated SaaS ops workflows', 'Executive SaaS health dashboard', 'Technical handover documentation'],
      },
    ],
    problemsWeSolve: [
      {
        title: 'Conflicting numbers across CRM, ads, and finance',
        description: 'Standardised data models and Power BI dashboards remove reporting guesswork.',
      },
      {
        title: 'Teams buried in repetitive manual triage',
        description: 'Documented automations handle routing, enrichment, alerts, and reporting reliably around the clock.',
      },
      {
        title: 'Unstructured AI adoption with no measurable ROI',
        description: 'Focused AI modules ship with clear evaluation checks, privacy guardrails, and practical human oversight.',
      },
    ],
    deliverables: [
      'Clean ETL & BI dashboard models',
      'Auditable AI & LLM integration modules',
      'Documented workflow automation blueprints',
      'Telemetry schemas & alert monitoring',
      'Security, privacy & cost-control notes',
      'Team enablement & SOP guides',
    ],
    relatedWorkSlugs: ['execpulse-powerbi-analytics-suite', 'workflowai-automation-engine'],
    faqs: [
      {
        question: 'How does "SaaS Growth & AI Operations" differ from Category C Growth Teams?',
        answer: 'Category B delivers the technical engineering and automation systems (data pipelines, dashboards, AI workflows, telemetry setup). Category C provides dedicated embedded specialists who operate and scale campaigns every week.',
      },
      {
        question: 'Do you keep company data private when building AI workflows?',
        answer: 'Yes. We design privacy-first architectures with scoped API keys, minimal data retention, and human review gates before client-facing outputs.',
      },
    ],
  },
  {
    slug: 'growth-teams',
    code: 'C',
    title: 'Growth Teams',
    shortTitle: 'Growth Teams',
    icon: 'Users',
    badge: 'Dedicated Execution Pods',
    shortDescription:
      'Embedded cross-functional teams operating on monthly sprints to scale creators, e-commerce brands, SaaS products, and AI operations.',
    heroDescription:
      'Skip slow multi-vendor hiring. Plug in a coordinated growth pod aligned around weekly sprints, shared KPIs, clear accountability, and continuous iteration.',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cross-functional digital growth team collaborating in a sprint review',
    services: [
      {
        slug: 'creator-growth-team',
        name: 'Creator Growth Team',
        summary: 'A dedicated pod helping creators, coaches, and personal brands build funnels, websites, products, email flows, and audience monetisation.',
        problem: 'Growing audiences stall financially without structured landing pages, product tech, email capture, and repeatable launch execution.',
        solution: 'Our pod manages your digital infrastructure, offer pages, lead magnets, distribution analytics, and monetisation systems behind the scenes.',
        included: ['Creator web hub & funnel builds', 'Digital product & membership tech', 'Email capture & launch automation', 'Audience analytics & offer optimisation'],
        deliverables: ['Dedicated weekly sprint cadence', 'Live funnel & offer pages', 'Monthly monetisation dashboard', 'Async Slack/call coordination'],
      },
      {
        slug: 'ecommerce-growth-team',
        name: 'E-commerce Growth Team',
        summary: 'Embedded specialists uniting Shopify optimisation, paid shopping, Meta Ads, SEO, CRO, and revenue analytics for online stores.',
        problem: 'Online stores struggle when dev fixes wait weeks while ad buyers burn spend on unoptimised product pages.',
        solution: 'One integrated team ships storefront improvements, refreshes ad strategies, tunes feeds, and optimises conversion rates together.',
        included: ['Ongoing Shopify / storefront dev sprints', 'Google Shopping & Meta Ads management', 'Technical SEO & collection optimisation', 'CRO testing & cohort reporting'],
        deliverables: ['Weekly growth sprint board', 'Storefront & CRO deployments', 'Bi-weekly performance reviews', 'Live ROAS & margin reporting'],
      },
      {
        slug: 'saas-growth-team',
        name: 'SaaS Growth Team',
        summary: 'A dedicated ongoing squad running acquisition, landing page sprints, technical SEO, product onboarding experiments, and lifecycle nurturing.',
        problem: 'SaaS founders need consistent experimentation across marketing pages, paid search, SEO, and onboarding—not disconnected one-off projects.',
        solution: 'Our embedded pod operates alongside your product team each week to drive qualified demos, trial activations, and retention improvements.',
        included: ['Dedicated growth strategist, dev & marketer', 'Rapid landing page & SEO cluster execution', 'Google/LinkedIn demand & trial campaigns', 'Activation & conversion experiment sprints'],
        deliverables: ['Quarterly growth OKR roadmap', 'Weekly sprint output & demos', 'Experiment win/loss log', 'Pipeline & CAC dashboard reviews'],
      },
      {
        slug: 'ai-operations-team',
        name: 'AI Operations Team',
        summary: 'An ongoing specialist pod that continuously maintains, improves, trains, and expands your internal AI workflows and business automations.',
        problem: 'Automations and AI tools degrade over time as APIs change, prompts drift, and new team processes emerge.',
        solution: 'Instead of a one-time build, our AI Operations Team acts as your fractional automation desk—monitoring runs, refining prompts, and shipping new workflows every month.',
        included: ['Proactive monitoring of live AI & webhook flows', 'Monthly new workflow discovery & rollout', 'Prompt quality QA & cost optimisation', 'Staff enablement & governance updates'],
        deliverables: ['Ongoing SLA automation support', 'Monthly efficiency & uptime digest', 'New workflow releases per sprint', 'Updated SOP & prompt registry'],
      },
    ],
    problemsWeSolve: [
      {
        title: 'Hiring multiple full-time specialists takes months',
        description: 'Deploy an experienced cross-functional pod immediately across engineering, growth, data, and automation.',
      },
      {
        title: 'Zero coordination between developers and marketers',
        description: 'Growth Teams share one backlog, one KPI scorecard, and one weekly sprint rhythm.',
      },
      {
        title: 'Systems going stale after initial launch',
        description: 'Ongoing pods continuously test, maintain, and compound performance month after month.',
      },
    ],
    deliverables: [
      'Dedicated team pod & sprint manager',
      'Shared weekly task & experiment backlog',
      'Transparent monthly KPI scorecards',
      'Async updates across global timezones',
      'Quarterly roadmap & executive reviews',
      'Full documentation of every shipped asset',
    ],
    relatedWorkSlugs: ['pulseboard-saas-platform', 'kanso-commerce-shopify-store'],
    faqs: [
      {
        question: 'How is an embedded Growth Team structured?',
        answer: 'Each pod is tailored to your stage—combining a lead strategist with the exact mix of web developer, paid/SEO marketer, CRO specialist, or AI/automation engineer needed each month.',
      },
      {
        question: 'Can we start with a smaller sprint before scaling a pod?',
        answer: 'Yes. Many international clients begin with a focused 30-to-60-day roadmap sprint to validate collaboration and momentum first.',
      },
    ],
  },
  {
    slug: 'digital-growth-marketing',
    code: 'D',
    title: 'Digital Growth & Marketing',
    shortTitle: 'Digital Marketing',
    icon: 'TrendingUp',
    badge: 'Acquisition & Conversion',
    shortDescription:
      'Data-backed SEO, Google Ads, Meta Ads, social media management, B2B/B2C lead generation, and conversion rate optimization.',
    heroDescription:
      'Acquire qualified demand across search and social with transparent budgets, disciplined targeting, clean conversion tracking, and ongoing CRO testing.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Digital marketing strategist reviewing SEO and paid campaign dashboards',
    services: [
      {
        slug: 'seo',
        name: 'SEO',
        summary: 'Technical SEO, commercial content architecture, local visibility, and AI-ready search clarity built for lasting organic demand.',
        problem: 'Inconsistent blogging and neglected technical issues keep high-value service and product pages buried.',
        solution: 'We fix crawl/speed bottlenecks, target high-intent buyer topics, strengthen schema markup, and track organic pipeline honestly.',
        included: ['Technical & Core Web Vitals SEO audits', 'Intent-led keyword & page architecture', 'Local & international SEO structuring', 'Structured data & AI-search answer readiness'],
        deliverables: ['Prioritised SEO execution roadmap', 'Optimised content & metadata briefs', 'Dev-ready technical tickets', 'Monthly organic query & lead reports'],
      },
      {
        slug: 'google-ads',
        name: 'Google Ads',
        summary: 'High-intent Search, Shopping, Display, and remarketing campaigns engineered around strict negative keywords and net ROI.',
        problem: 'Automated defaults and broad match sprawl quietly waste budget on irrelevant clicks.',
        solution: 'We structure clean campaigns tied to verified conversion signals, active query filtering, and message-matched landing pages.',
        included: ['Account audit & waste elimination', 'Search, PMax & Shopping campaign structure', 'Negative keyword & bid governance', 'Enhanced conversion tracking verification'],
        deliverables: ['90-day paid search roadmap', 'Weekly query & bid optimisation log', 'Landing page recommendations', 'Live spend & lead/ROAS dashboard'],
      },
      {
        slug: 'meta-ads',
        name: 'Meta Ads',
        summary: 'Full-funnel Facebook and Instagram acquisition, structured creative angle testing, and disciplined remarketing.',
        problem: 'Unstructured boosting and fatigued ad sets push CPMs up while lead quality drops.',
        solution: 'We run methodical audience and messaging tests backed by clean pixel/CAPI signals and CRM feedback loops.',
        included: ['Full-funnel campaign architecture', 'Hook, copy & offer testing matrix', 'Meta Pixel & Conversions API QA', 'Sequenced remarketing without fatigue'],
        deliverables: ['Monthly testing roadmap', 'Ad copy & briefing sheets', 'Weekly pacing & optimisation updates', 'Transparent performance summary'],
      },
      {
        slug: 'social-media-management',
        name: 'Social Media Management',
        summary: 'Strategic editorial calendars, brand-consistent publishing, LinkedIn authority building, and community care.',
        problem: 'Sporadic, off-tone posting weakens credibility when prospects research your company online.',
        solution: 'We plan structured content pillars, write sharp business copy, manage scheduling, and monitor engagement metrics consistently.',
        included: ['Channel voice & pillar framework', 'Monthly editorial & approval calendar', 'Copywriting, scheduling & formatting', 'Community care & insight reporting'],
        deliverables: ['Social strategy playbook', 'Approved monthly content calendar', 'Consistent multi-channel publishing', 'Monthly engagement & traffic digest'],
      },
      {
        slug: 'lead-generation',
        name: 'Lead Generation',
        summary: 'End-to-end B2B and B2C enquiry engines connecting targeted ads, SEO landing pages, CRM qualification, and follow-up.',
        problem: 'Cheap form fills clog sales pipelines when campaigns optimise for quantity instead of buyer fit.',
        solution: 'We align targeting, qualification questions, dedicated landing pages, and CRM feedback loops around sales-ready leads.',
        included: ['ICP & offer positioning alignment', 'High-converting landing page wireframes', 'Multi-channel paid & organic capture', 'CRM routing & lead-quality scoring'],
        deliverables: ['Funnel architecture blueprint', 'Live lead capture & tracking setup', 'Qualified pipeline reporting', 'Weekly cost-per-SQL optimisation'],
      },
      {
        slug: 'conversion-rate-optimization',
        name: 'Conversion Rate Optimization',
        summary: 'Evidence-led UX audits, funnel diagnostics, and structured A/B experiments that lift revenue from existing traffic.',
        problem: 'Sending more paid traffic to leaky, confusing pages multiplies wasted acquisition spend.',
        solution: 'We diagnose drop-offs using analytics and usability audits, then test clear improvements across copy, hierarchy, and forms.',
        included: ['GA4 funnel & drop-off diagnostics', 'Mobile UX & form friction audit', 'Prioritised ICE hypothesis backlog', 'Landing page iteration & test readouts'],
        deliverables: ['Comprehensive CRO audit deck', 'Prioritised experiment roadmap', 'Wireframes / updated page specs', 'Post-test performance summaries'],
      },
    ],
    problemsWeSolve: [
      {
        title: 'Wasted ad budget on unqualified traffic',
        description: 'Strict campaign hygiene, clean conversion signals, and message-matched landing pages protect every dollar.',
      },
      {
        title: 'Disconnected marketing channels competing for credit',
        description: 'Unified tracking and CRM integration expose which channels genuinely generate qualified pipeline.',
      },
      {
        title: 'Flat conversion rates despite rising traffic',
        description: 'Continuous CRO turns more existing visitors into booked calls, demos, and completed orders.',
      },
    ],
    deliverables: [
      'Channel strategy & 90-day growth roadmap',
      'Audited tracking & conversion events',
      'Structured campaign & SEO execution',
      'Landing page & CRO testing specs',
      'Weekly pacing logs & monthly reviews',
      '100% client-owned ad & analytics accounts',
    ],
    relatedWorkSlugs: ['kanso-commerce-shopify-store', 'atlas-corporate-web-platform'],
    faqs: [
      {
        question: 'Is ad spend billed separately from management fees?',
        answer: 'Yes. Media budgets are paid directly to Google, Meta, or LinkedIn from your own ad account for complete transparency.',
      },
      {
        question: 'Do you support international multi-currency ad campaigns?',
        answer: 'Yes. We structure regional campaigns cleanly for India, USA, UK, Canada, Australia, UAE, and multi-market rollouts.',
      },
    ],
  },
  {
    slug: 'cloud-security-support',
    code: 'E',
    title: 'Cloud, Security & Support',
    shortTitle: 'Cloud & Support',
    icon: 'ShieldCheck',
    badge: 'Reliability & Protection',
    shortDescription:
      'Managed cloud hosting, zero-downtime deployments, database care, website security hardening, maintenance, and responsive technical support.',
    heroDescription:
      'Keep mission-critical websites, stores, and web applications fast, backed up, patched, and dependable across every timezone with proactive engineering care.',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern cloud server infrastructure and cybersecurity monitoring',
    services: [
      {
        slug: 'cloud-hosting',
        name: 'Cloud Hosting',
        summary: 'Right-sized cloud infrastructure setup, CDN caching, SSL automation, and cost monitoring tailored to your traffic.',
        problem: 'Underpowered shared hosting crashes during traffic spikes while misconfigured cloud servers silently run up steep bills.',
        solution: 'We configure scalable, clean cloud hosting with proper caching, HTTPS, monitoring, and transparent billing ownership.',
        included: ['Hosting architecture & provider selection', 'CDN, caching & SSL/TLS setup', 'Environment separation (dev/staging/prod)', 'Uptime & resource usage alerts'],
        deliverables: ['Configured cloud environment', 'Infrastructure architecture map', 'Cost & scaling guidelines', 'Secure access handover'],
      },
      {
        slug: 'website-deployment',
        name: 'Website Deployment',
        summary: 'Reliable CI/CD pipelines, DNS/SSL transitions, staging checks, and smooth zero-downtime production launches.',
        problem: 'Manual FTP uploads and rushed DNS edits lead to broken links, lost emails, and unexpected site downtime.',
        solution: 'We automate clean Git-based deployments with rollback safety, pre-launch SEO redirect checks, and DNS validation.',
        included: ['Git CI/CD pipeline configuration', 'DNS, MX & SSL cutover checks', '301 redirect & sitemap verification', 'Rollback & post-launch smoke tests'],
        deliverables: ['Automated deployment workflow', 'Go-live runbook checklist', 'Post-launch verification report', 'Rollback instructions'],
      },
      {
        slug: 'database-management',
        name: 'Database Management',
        summary: 'Automated backups, schema indexing, performance tuning, and safe migrations for MongoDB and relational databases.',
        problem: 'Unindexed queries slow entire apps down, while untested backups fail precisely when disaster strikes.',
        solution: 'We implement reliable backup schedules, access least-privilege rules, query optimisation, and recovery testing.',
        included: ['Automated backup & retention setup', 'Query indexing & bottleneck tuning', 'Access control & encryption hygiene', 'Safe schema migration procedures'],
        deliverables: ['Backup & recovery policy doc', 'Performance audit & index updates', 'Monitoring alerts setup', 'Migration runbook'],
      },
      {
        slug: 'website-security',
        name: 'Website Security',
        summary: 'Proactive hardening, firewall setup, vulnerability patching, malware cleanup prevention, and secure header policies.',
        problem: 'Exposed admin panels, outdated plugins, and missing security headers invite downtime, spam, and data breaches.',
        solution: 'We layer sensible security controls across application, server, and DNS layers to protect brand reputation and user trust.',
        included: ['Vulnerability & plugin hygiene audit', 'WAF, rate-limiting & bot protection setup', 'Security headers, SSL & 2FA enforcement', 'Access rotation & audit review'],
        deliverables: ['Security audit & remediation log', 'Hardened firewall & header rules', 'Backup & incident checklist', 'Periodic review schedule'],
      },
      {
        slug: 'website-maintenance',
        name: 'Website Maintenance',
        summary: 'Scheduled core/dependency updates, broken-link checks, speed tune-ups, and small iterative content or UI tweaks.',
        problem: 'Neglected websites slowly break across browsers, lose speed scores, and expose unpatched vulnerabilities.',
        solution: 'Monthly maintenance keeps your site healthy, fast, and current through safe staging-tested updates.',
        included: ['Core, plugin & npm package updates', 'Staging verification before live push', 'Automated uptime & broken-link sweeps', 'Routine speed & backup checks'],
        deliverables: ['Monthly maintenance report', 'Tested update deployment log', 'Backup verification confirmation', 'Dedicated minor-edit hours'],
      },
      {
        slug: 'technical-support',
        name: 'Technical Support',
        summary: 'Responsive ticketed engineering assistance resolving bugs, integration hiccups, DNS/email issues, and urgent fixes.',
        problem: 'When a checkout, form, or API fails, waiting days for a freelancer directly costs leads and revenue.',
        solution: 'Our technical support desk triages, diagnoses, and resolves issues quickly with clear status communication.',
        included: ['Structured issue ticketing & triage', 'Bug investigation & patch releases', 'Third-party API & webhook debugging', 'Priority response windows for SLA clients'],
        deliverables: ['Root-cause incident summaries', 'Tested code/config fixes', 'Preventive recommendations', 'Monthly support usage log'],
      },
    ],
    problemsWeSolve: [
      {
        title: 'Unexpected downtime during launches or ad peaks',
        description: 'Scalable cloud setups, CDN caching, and proactive uptime monitoring keep sites resilient.',
      },
      {
        title: 'Security anxiety around outdated sites and plugins',
        description: 'Scheduled staging-tested patching, hardened firewalls, and automated backups protect every asset.',
      },
      {
        title: 'No reliable engineer to call when something breaks',
        description: 'Clear SLA technical support removes panic when forms, integrations, or deployments need fast attention.',
      },
    ],
    deliverables: [
      'Cloud architecture & deployment pipelines',
      'Automated backup & monitoring setup',
      'Security hardening & remediation logs',
      'Monthly maintenance health reports',
      'Ticketed SLA technical support access',
      'Full client ownership of cloud accounts',
    ],
    relatedWorkSlugs: ['pulseboard-saas-platform', 'fieldflow-operations-web-app'],
    faqs: [
      {
        question: 'Can you maintain a website that another agency originally built?',
        answer: 'Yes. We begin with a brief technical onboarding audit covering code health, hosting, backups, and security risks before starting ongoing care.',
      },
      {
        question: 'Do we keep ownership of AWS, Vercel, Hostinger, or domain accounts?',
        answer: 'Always. All infrastructure and domain accounts remain strictly in your company’s name.',
      },
    ],
  },
];

export function getCategoryBySlug(slug) {
  return serviceCategories.find((cat) => cat.slug === slug);
}

export function getServiceBySlugs(categorySlug, serviceSlug) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const service = category.services.find((s) => s.slug === serviceSlug);
  if (!service) return null;
  return { ...service, category };
}
