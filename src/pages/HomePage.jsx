import { useState, useEffect } from 'react';
import { ArrowRight, Play, X, Film } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories } from '../data/servicesData';
import { workProjects } from '../data/workData';
import { articles } from '../data/insightsData';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { RevealOnScroll } from '../components/ui/RevealOnScroll';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ArticleCard } from '../components/cards/ArticleCard';
import { TestimonialCard } from '../components/cards/TestimonialCard';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { EnquiryForm } from '../components/sections/EnquiryForm';

const placeholderMetrics = [
  {
    value: '[Metric 01]',
    label: 'Verified ROAS Placeholder',
    note: 'Replace with audited client data',
  },
  {
    value: '[Metric 02]',
    label: 'Organic Pipeline Placeholder',
    note: 'Populate post-case-study approval',
  },
  {
    value: '[Metric 03]',
    label: 'Campaign Assets Produced',
    note: 'Annual photo & video deliverable count',
  },
  {
    value: '[Metric 04]',
    label: 'Client Retention Placeholder',
    note: 'Update once live figures are approved',
  },
];

const placeholderTestimonials = [
  {
    quote:
      'Placeholder client quote highlighting how uniting studio production with search and paid media streamlined execution and clarified reporting. Replace with an approved testimonial prior to launch.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company Name]',
  },
  {
    quote:
      'Placeholder client quote describing creative quality, campaign responsiveness, and transparent analytics communication. Replace with a verified customer quote before going live.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company Name]',
  },
  {
    quote:
      'Placeholder client quote reflecting partnership experience across photography, brand design, and growth consulting. Replace with approved client feedback before publication.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company Name]',
  },
];

export function HomePage() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setShowreelOpen(false);
    }
    if (showreelOpen) {
      document.addEventListener('keydown', onKey);
    }
    return () => document.removeEventListener('keydown', onKey);
  }, [showreelOpen]);

  return (
    <>
      {/* 2–6. Hero Section & Showreel Visual */}
      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="container-site">
          <div className="mx-auto max-w-4xl text-center">
            <Badge tone="blue" className="mb-6">
              Integrated Creative &amp; Digital Performance Agency
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {siteConfig.headline}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-body-slate sm:text-xl">
              {siteConfig.subheadline}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to={siteConfig.primaryCta.to} size="lg" className="w-full sm:w-auto">
                {siteConfig.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={siteConfig.secondaryCta.to}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {siteConfig.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Large Hero Showreel / Studio Image */}
          <div className="mt-12 sm:mt-14 lg:mt-16">
            <button
              type="button"
              onClick={() => setShowreelOpen(true)}
              aria-label="Play agency showreel preview"
              className="group relative block w-full overflow-hidden rounded-3xl border border-line bg-navy text-left shadow-[0_24px_60px_-30px_rgba(15,23,42,0.28)]"
            >
              <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1800&q=80"
                  alt="Modern creative agency studio production set representing our showreel"
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/25 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white text-navy shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-1 h-6 w-6 sm:h-7 sm:w-7 fill-navy" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-8 sm:right-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
                    Agency Showreel Placeholder
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white sm:text-xl">
                    Studio Craft Meets Measurable Digital Execution
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-navy/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  Preview Showreel
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 7. Six Service Category Cards */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="Six core disciplines. One accountable team."
            description="Every capability required to capture attention, convert demand, and prove commercial return—working from a single strategy."
            action={
              <Button to="/services" variant="secondary">
                All Services Overview
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat, idx) => (
              <RevealOnScroll key={cat.slug} delay={idx * 40}>
                <ServiceCard category={cat} variant="compact" />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Work and Projects */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured projects &amp; concept demonstrations."
            description="Demonstration engagements below are clearly labelled Concept Work until approved client case studies are published."
            action={
              <Button to="/work" variant="secondary">
                View All Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {workProjects.map((project, idx) => (
              <RevealOnScroll key={project.slug} delay={idx * 50}>
                <ProjectCard project={project} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 9. How We Work — Discover, Strategise, Create, Grow */}
      <ProcessSteps bgClass="bg-surface" />

      {/* 10. Results and Testimonials (Strictly Labelled Placeholders) */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Results &amp; Testimonials"
            title="Proof frameworks ready for verified client outcomes."
            description="We do not invent metrics or testimonials. The layout below holds clearly labelled placeholders ready for approved client figures and quotes."
            align="center"
          />

          {/* Results Placeholder Bar */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {placeholderMetrics.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-line bg-surface p-6 text-center"
              >
                <p className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-navy">{item.label}</p>
                <p className="mt-1 text-xs text-muted">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Testimonials Placeholder Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {placeholderTestimonials.map((item, idx) => (
              <RevealOnScroll key={idx} delay={idx * 50}>
                <TestimonialCard
                  quote={item.quote}
                  author={item.author}
                  role={item.role}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Latest Articles from Insights */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Insights"
            title="Practical perspectives on creative, search, and growth."
            description="Field notes written for marketing leaders uniting brand craft with measurable digital acquisition."
            action={
              <Button to="/insights" variant="secondary">
                All Articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article, idx) => (
              <RevealOnScroll key={article.slug} delay={idx * 45}>
                <ArticleCard article={article} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Enquiry Form */}
      <section id="enquiry" className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Start Your Project
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
                Tell us what you are building next.
              </h2>
              <p className="text-base leading-relaxed text-body-slate">
                Share the disciplines you need—from a studio product shoot to full-funnel paid media, SEO, or analytics—and our team will respond with clear next steps.
              </p>
              <div className="space-y-3 rounded-2xl border border-line bg-surface p-6 text-sm text-body-slate">
                <p className="font-display font-semibold text-navy">
                  What happens after you submit?
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>A senior strategist reviews your brief and selected services.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>We schedule a focused consultation call to confirm scope and goals.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>You receive a structured proposal covering deliverables, timeline, and KPIs.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Showreel Modal */}
      {showreelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agency showreel preview"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowreelOpen(false)}
              aria-label="Close showreel modal"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex aspect-video flex-col items-center justify-center gap-4 bg-slate-900 px-6 text-center text-white">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/20 text-blue-400">
                <Film className="h-8 w-8" />
              </span>
              <h3 className="font-display text-2xl font-bold">
                Agency Showreel Placeholder
              </h3>
              <p className="max-w-md text-sm text-slate-300">
                Replace this placeholder modal with your hosted Vimeo, YouTube, or MP4 studio showreel embed once production footage is finalised.
              </p>
              <Button to="/portfolio" variant="primary" size="sm" onClick={() => setShowreelOpen(false)}>
                Explore Photo &amp; Video Portfolio
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
