# Vantage North — Digital Marketing & Creative Agency (Frontend Only)

Responsive React.js + Tailwind CSS + React Router frontend built for a premium digital marketing and creative agency. Ready for future Node.js, Express.js, and MongoDB / headless CMS integration.

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS 3.4** with custom design tokens matching the brand palette:
  - Deep Navy: `#0F172A`
  - Primary Blue: `#3B82F6`
  - Light Background: `#F8FAFC`
  - Grey Text: `#94A3B8`
  - Soft Grey: `#E5E7EB`
  - White: `#FFFFFF`
- **React Router DOM v6**
- **Lucide React** icons
- **Recharts** (lazy-loaded on Case Study pages only)

## Running Locally
```bash
npm install
npm run dev
```
Production build:
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
  api/client.js              # Backend-ready API facade (currently mocked)
  data/
    siteConfig.js            # Branding, nav, contact placeholders, process steps
    servicesData.js          # Exact 6 categories + 9 priority service detail pages
    workData.js              # Demonstration "Concept Work" case studies
    portfolioData.js         # Photography & video gallery with filter metadata
    insightsData.js          # CMS-ready editorial articles
    teamData.js              # Editable team placeholder cards
    legalData.js             # Privacy, Cookies & Terms placeholder content
  components/
    ui/                      # Button, Badge, SectionHeading, Breadcrumbs, SmartImage, FaqAccordion, RevealOnScroll
    layout/                  # Header (6-item Services dropdown + mobile drawer), Footer, Layout
    cards/                   # ServiceCard, ProjectCard, ArticleCard, TestimonialCard, TeamCard
    sections/                # ProcessSteps, CtaSection, EnquiryForm
  pages/                     # All route pages and dynamic templates
```

## Routes
- `/` — Homepage (exact required 13-section order)
- `/services` — Services overview (exact 6 categories)
- `/services/photography-video`
- `/services/creative-design`
- `/services/search-marketing`
- `/services/paid-media`
- `/services/social-content`
- `/services/data-growth`
- `/services/:categorySlug/:serviceSlug` — 9 priority service detail pages
- `/work` and `/work/:slug` — Concept Work & case studies
- `/portfolio` — Filterable photography & video portfolio with lightbox
- `/about` — Agency intro, vision, mission, approach, process & team
- `/contact` — Full enquiry form with validation, booking slot UI & WhatsApp CTA
- `/insights` and `/insights/:slug` — Featured & editorial articles
- `/privacy`, `/cookies`, `/terms` — Placeholder legal templates

## Future Backend Integration (Node.js / Express / MongoDB)
1. Replace the mock implementation inside `src/api/client.js` (`submitEnquiry`) with a `fetch()` call to your Express endpoint (e.g., `POST /api/enquiries`).
2. Swap static exports in `src/data/*` with API queries or CMS hooks while keeping the exact data shape.
3. Replace placeholder contact details, showreel embed URL, approved client metrics, testimonials, team bios, and legal copy before launch.
