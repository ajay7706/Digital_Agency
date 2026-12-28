/**
 * Central site configuration — replace placeholder details before launch.
 * Ready to be served from a Node.js / Express.js CMS endpoint later.
 */
export const siteConfig = {
  brandName: 'Vantage North',
  brandTagline: 'Digital Marketing & Creative Agency',
  logoSubtitle: 'Agency Logo Placeholder',
  headline: 'Creative and Performance Under One Roof.',
  subheadline: 'We shoot it, we promote it, we prove what it did.',
  primaryCta: {
    label: 'Book a Free Consultation',
    to: '/contact',
  },
  secondaryCta: {
    label: 'Explore Our Work',
    to: '/work',
  },
  description:
    'An integrated digital marketing and creative production studio combining commercial photography, brand design, search, paid media, social campaigns, and analytics under one roof.',
  contact: {
    email: 'hello@agency-placeholder.com',
    phone: '+44 (0)20 7946 0000',
    whatsappNumber: '442079460000',
    whatsappDisplay: '+44 (0)20 7946 0000',
    addressLine1: '14 Studio Quarter, Floor 4 [Placeholder]',
    addressLine2: 'London, EC1V 2NX, United Kingdom',
    hours: 'Mon – Fri, 09:00 – 18:00 GMT',
  },
  socials: [
    { label: 'LinkedIn', href: '#linkedin-placeholder' },
    { label: 'Instagram', href: '#instagram-placeholder' },
    { label: 'YouTube', href: '#youtube-placeholder' },
    { label: 'X / Twitter', href: '#x-placeholder' },
  ],
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services', hasDropdown: true },
    { label: 'Work', to: '/work' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'About', to: '/about' },
    { label: 'Insights', to: '/insights' },
    { label: 'Contact', to: '/contact' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Cookies Policy', to: '/cookies' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Discover',
      summary:
        'We audit your brand positioning, channels, creative assets, tracking accuracy, and commercial goals to uncover real bottlenecks and growth levers.',
      deliverables: ['Channel & asset audit', 'Audience & competitor map', 'Measurement baseline'],
    },
    {
      number: '02',
      title: 'Strategise',
      summary:
        'We align creative production and media buying in one unified roadmap—defining messaging, channel mix, budgets, KPIs, and testing cadences.',
      deliverables: ['Integrated channel plan', 'Creative direction brief', 'KPI & attribution model'],
    },
    {
      number: '03',
      title: 'Create',
      summary:
        'Our studio and digital teams execute side by side: shooting photography and films, designing ad systems, shipping SEO improvements, and launching campaigns.',
      deliverables: ['Photo, film & design assets', 'Search & paid campaign build', 'Tracking & landing pages'],
    },
    {
      number: '04',
      title: 'Grow',
      summary:
        'We monitor performance through clean dashboards, iterate on creative and targeting every sprint, optimise conversion paths, and scale what proves ROI.',
      deliverables: ['Live reporting dashboards', 'Creative & CRO testing', 'Quarterly growth sprints'],
    },
  ],
  budgetRanges: [
    'Under $5,000 / project',
    '$5,000 – $15,000',
    '$15,000 – $35,000',
    '$35,000 – $75,000',
    '$75,000+ / annual retainer',
    'Not sure yet — advise me',
  ],
  consultationSlots: [
    { day: 'Tuesday', date: 'Next available', times: ['10:00', '14:00', '16:30'] },
    { day: 'Wednesday', date: 'Next available', times: ['09:30', '11:30', '15:00'] },
    { day: 'Thursday', date: 'Next available', times: ['10:30', '13:30', '16:00'] },
  ],
};
