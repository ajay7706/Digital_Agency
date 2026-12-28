/**
 * Insights / Blog Articles — CMS-ready structured schema.
 * Ready to be swapped for MongoDB / headless CMS responses later.
 */

export const articles = [
  {
    slug: 'uniting-studio-production-and-paid-media',
    featured: true,
    category: 'Integrated Strategy',
    title: 'Why Splitting Creative Production and Paid Media Quietly Inflates Acquisition Costs',
    excerpt:
      'When photographers, designers, and media buyers work in separate silos, campaigns lose speed and creative coherence. Here is how a single production-to-performance loop fixes it.',
    date: 'December 12, 2026',
    readTime: '6 min read',
    author: {
      name: '[Author Name — Placeholder]',
      role: 'Strategy & Production Lead',
    },
    image:
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Camera setup inside a modern production studio',
    content: [
      {
        type: 'paragraph',
        text: 'Most growing brands reach a familiar bottleneck: they invest generously in a studio shoot, wait weeks for polished exports, hand a folder of landscape images to a separate paid media vendor, and watch campaign efficiency flatten out within ten days.',
      },
      {
        type: 'heading',
        text: '1. Creative Fatigue Is Really a Planning Problem',
      },
      {
        type: 'paragraph',
        text: 'Modern ad platforms reward creative variety—distinct hooks, visual ratios, proof angles, and pacing. When creative briefs are separated from media account learnings, teams shoot beautiful imagery that lacks the exact formats, captions, or 9:16 openers campaigns actually need.',
      },
      {
        type: 'heading',
        text: '2. Shoot Once, Version Purposefully',
      },
      {
        type: 'paragraph',
        text: 'Running studio direction alongside media strategists changes the call sheet immediately. Alongside flagship hero visuals, crews capture detail proofs, alternate opening frames, and clean product cut-outs designed to plug straight into landing pages and ad testing matrices.',
      },
      {
        type: 'heading',
        text: '3. Close the Feedback Loop With Clean Data',
      },
      {
        type: 'paragraph',
        text: 'Once assets go live, structured naming conventions tie creative concepts directly to analytics and conversion outcomes. The next sprint does not guess—it iterates purposefully on the framing, messages, and proof points buyers already responded to.',
      },
    ],
  },
  {
    slug: 'preparing-your-website-for-ai-search-geo-aeo',
    featured: false,
    category: 'Search Marketing',
    title: 'Preparing Your Brand for AI Search: A Practical GEO & AEO Checklist',
    excerpt:
      'Search discovery now spans classic blue links and generative AI answers. Focus on these five fundamentals to keep your brand clear, structured, and easy to cite.',
    date: 'November 28, 2026',
    readTime: '5 min read',
    author: {
      name: '[Author Name — Placeholder]',
      role: 'Search Marketing Lead',
    },
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Laptop showing clean web architecture and search strategy framework',
    content: [
      {
        type: 'paragraph',
        text: 'Generative Engine Optimisation (GEO) and Answer Engine Optimisation (AEO) are not mysterious hacks—they are an extension of disciplined technical SEO and unmistakable editorial clarity.',
      },
      {
        type: 'heading',
        text: 'Lead With Concise, Verifiable Answers',
      },
      {
        type: 'paragraph',
        text: 'Structure service pages, FAQs, and comparison guides so direct answers appear plainly beneath clear headings. Avoid buried fluff or vague superlatives that automated systems cannot substantiate.',
      },
      {
        type: 'heading',
        text: 'Reinforce Entity Signals With Schema',
      },
      {
        type: 'paragraph',
        text: 'Accurate Organisation, Service, Product, Breadcrumb, and FAQ schema remove ambiguity about who you are, what you offer, and where you operate—supporting both traditional search engines and AI summaries.',
      },
      {
        type: 'heading',
        text: 'Prioritise Speed and Crawl Accessibility',
      },
      {
        type: 'paragraph',
        text: 'Fast Core Web Vitals, clean internal linking, and consistent canonical tags ensure your best content is crawled reliably without wasted render budget.',
      },
    ],
  },
  {
    slug: 'fixing-marketing-tracking-before-scaling-ads',
    featured: false,
    category: 'Data and Growth',
    title: 'Before You Raise Ad Spend, Audit These Four Measurement Essentials',
    excerpt:
      'Scaling campaigns on duplicated events or broken attribution silently drains budget. Run this quick diagnostic across GA4, Tag Manager, and your CRM first.',
    date: 'November 14, 2026',
    readTime: '4 min read',
    author: {
      name: '[Author Name — Placeholder]',
      role: 'Analytics & CRO Specialist',
    },
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean analytics dashboard visual on a widescreen monitor',
    content: [
      {
        type: 'paragraph',
        text: 'Ad algorithms are only as disciplined as the conversion signals you feed them. Before increasing spend by a single dollar, verify that every tracked event reflects genuine commercial intent.',
      },
      {
        type: 'heading',
        text: '1. Eliminate Duplicate Lead or Purchase Fires',
      },
      {
        type: 'paragraph',
        text: 'Page refreshes on thank-you URLs or overlapping plugin integrations regularly double-count conversions, tricking automated bidding into over-investing in weak placements.',
      },
      {
        type: 'heading',
        text: '2. Align CRM Stages With Ad Platforms',
      },
      {
        type: 'paragraph',
        text: 'Raw form fills rarely tell the whole story for B2B or considered purchases. Feeding qualified pipeline milestones back into analytics separates real buyers from spam enquiries.',
      },
      {
        type: 'heading',
        text: '3. Standardise UTM Naming Conventions',
      },
      {
        type: 'paragraph',
        text: 'Inconsistent casing or missing campaign tags scatter performance data across dozens of messy rows. A simple shared taxonomy restores instant clarity.',
      },
    ],
  },
  {
    slug: 'structuring-high-converting-ecommerce-shoots',
    featured: false,
    category: 'Photography and Video',
    title: 'How to Structure an E-commerce Shoot That Covers Both PDPs and Paid Social',
    excerpt:
      'A practical shot-list blueprint showing how brands balance clean catalogue consistency with editorial warmth and vertical reel cuts in one shoot day.',
    date: 'October 29, 2026',
    readTime: '5 min read',
    author: {
      name: '[Author Name — Placeholder]',
      role: 'Executive Producer',
    },
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist commercial studio product photography setup',
    content: [
      {
        type: 'paragraph',
        text: 'An effective e-commerce shoot serves two very different jobs: answering practical buyer questions on the product page, and earning attention instantly inside crowded social feeds.',
      },
      {
        type: 'heading',
        text: 'Sequence Technical Frames First',
      },
      {
        type: 'paragraph',
        text: 'Lock in repeatable front, angle, scale, and detail packshots while lighting calibrations are fresh. Then pivot sets toward styled editorial scenes and dynamic motion loops.',
      },
      {
        type: 'heading',
        text: 'Capture Negative Space Intentionally',
      },
      {
        type: 'paragraph',
        text: 'Leaving generous clean space inside select hero frames lets creative designers overlay crisp headlines, pricing badges, and CTAs without awkwardly cropping the product.',
      },
    ],
  },
];

export function getArticleBySlug(slug) {
  return articles.find((item) => item.slug === slug);
}
