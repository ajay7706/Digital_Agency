# Vantage North — Digital Growth & Technology Agency (Frontend)

International Digital Growth & Technology Agency frontend targeting clients in India, USA, UK, Canada, Australia, UAE, and globally. Built by updating the existing React + Vite + Tailwind + React Router repository (no backend, database, or authentication exists yet).

## Brand Color System
- Deep Navy: `#14243A` (`navy`)
- Professional Blue: `#2463A6` (`brand`)
- Light Blue: `#EAF2FA` (`brand-soft`)
- White: `#FFFFFF`
- Light Grey: `#F4F6F8` (`surface`)
- Dark Text: `#202B38` (`ink`)

## Running Locally
```bash
npm install
npm run dev
```
Production build:
```bash
npm run build
```

## Optional Environment Variables (`.env`)
- `VITE_API_BASE_URL` — Connect `submitEnquiry` and `submitBookingRequest` in `src/api/client.js` to your Node.js / Express backend.
- `VITE_CALENDLY_URL` — Embed a live Calendly / Cal.com booking calendar directly inside `/book-a-call`. Without this variable, `/book-a-call` clearly operates in honest **Request Mode**.

## Key Routes
- `/` — 13-section redesigned homepage
- `/services` — 5 service categories (A–E)
- `/services/:categorySlug` & `/services/:categorySlug/:serviceSlug` — Category overview & individual detail pages
- `/industries` & `/industries/:industrySlug` — 9 target industries
- `/process` — 7-stage client journey timeline
- `/work` & `/work/:slug` — Sample / Demo projects across Website, E-commerce, SaaS, Web Apps, Mobile Apps, Dashboards & Analytics, and AI & Automation (`/portfolio` redirects to `/work`)
- `/book-a-call` — Timezone-aware consultation booking experience
- `/about` — Story, mission, vision, values, global approach & team placeholders
- `/contact` — Global enquiry form (country, phone code, currency & dynamic budget ranges)
- `/insights` & `/insights/:slug` — Editorial articles
- `/privacy`, `/cookies`, `/terms` — Placeholder legal pages

## Note on Client Portal & Admin Dashboard
No backend, MongoDB database, authentication, or admin/client dashboard exists in this repository yet. They should only be built once connected to a real backend API and auth service.
