import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Globe2, ShieldCheck, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories, getCategoryBySlug } from '../data/servicesData';
import { industries } from '../data/industriesData';
import { workProjects, workCategories } from '../data/workData';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { RevealOnScroll } from '../components/ui/RevealOnScroll';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProjectCard } from '../components/cards/ProjectCard';
import { TestimonialCard } from '../components/cards/TestimonialCard';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { CtaSection } from '../components/sections/CtaSection';

const placeholderTestimonials = [
  {
    quote:
      'Placeholder client quote illustrating how unified development, analytics, and performance marketing streamlined execution across regions. Replace with a verified client review before launch.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company — Country]',
  },
  {
    quote:
      'Placeholder client quote reflecting reliability, clean code delivery, transparent sprint communication, and ongoing cloud support. Replace with an approved testimonial.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company — Country]',
  },
  {
    quote:
      'Placeholder client quote describing how an embedded Growth Team accelerated product iterations, SEO, and paid acquisition. Replace with a genuine customer quote.',
    author: '[Client Name — Placeholder]',
    role: '[Role, Company — Country]',
  },
];

export function HomePage() {
  const [workFilter, setWorkFilter] = useState('All');

  const growthTeamsCategory = getCategoryBySlug('growth-teams');
  const growthTeams = growthTeamsCategory ? growthTeamsCategory.services : [];

  const filteredWork = useMemo(() => {
    if (workFilter === 'All') return workProjects.slice(0, 6);
    return workProjects.filter((item) => item.category === workFilter);
  }, [workFilter]);

  const caseStudyHighlights = workProjects.slice(0, 3);

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="border-b border-line bg-white pt-14 pb-16 sm:pt-18 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge tone="blue">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Serving India · USA · UK · Canada · Australia · UAE
              </Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
                {siteConfig.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-body-slate sm:text-lg">
                {siteConfig.subheadline}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Button to={siteConfig.primaryCta.to} size="lg">
                  {siteConfig.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to={siteConfig.secondaryCta.to} variant="secondary" size="lg">
                  {siteConfig.secondaryCta.label}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3 text-xs font-medium text-ink">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>Full-Stack Web &amp; Mobile</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>Data, AI &amp; Automation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>Dedicated Growth Teams</span>
                </div>
              </div>
            </div>

            {/* Clean Architectural Visual Panel */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_56px_-28px_rgba(20,36,58,0.22)]">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
                  alt="Digital technology and growth engineering team collaborating on modern web solutions"
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-white">
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-brand">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                        Delivery Model
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-navy">
                      5 Core Capabilities
                    </p>
                    <p className="text-xs text-muted">Projects &amp; Growth Pods</p>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-brand">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                        Global Standard
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-navy">
                      7-Step Process
                    </p>
                    <p className="text-xs text-muted">QA, Cloud &amp; SLA Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNOLOGIES & PLATFORMS */}
      <section className="border-b border-line bg-surface py-12 sm:py-14">
        <div className="container-site">
          <div className="flex flex-col items-center gap-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Technologies &amp; Platforms We Build With
            </p>
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
              {siteConfig.technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-line bg-white px-3 py-3.5 text-center transition-colors hover:border-brand/40"
                >
                  <span className="font-display text-sm font-bold text-navy">
                    {tech.name}
                  </span>
                  <span className="mt-0.5 text-[10px] font-medium text-muted">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES (Exact 5 Major Categories) */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Services"
            title="Five integrated service pillars built for modern businesses."
            description="Every technical, analytical, marketing, and operational capability needed to launch, automate, protect, and scale digital growth."
            action={
              <Button to="/services" variant="secondary">
                Explore All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat, idx) => (
              <RevealOnScroll key={cat.slug} delay={idx * 40}>
                <ServiceCard category={cat} variant="compact" />
              </RevealOnScroll>
            ))}

            {/* 6th grid slot keeps the 3x2 grid symmetrical and drives directly to consultation */}
            <div className="flex h-full flex-col justify-between rounded-2xl bg-navy p-7 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                  Custom Roadmap
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Not sure which mix fits your stage?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Book a 15- or 30-minute consultation to map the right blend of development, AI automation, marketing, or dedicated support.
                </p>
              </div>
              <div className="pt-7">
                <Button to="/book-a-call" variant="primary" className="w-full">
                  Book a Call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR GROWTH TEAMS */}
      <section className="section-padding border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Growth Teams"
            title="Dedicated execution pods without slow full-time hiring."
            description="Embedded cross-functional teams operating in weekly sprints across strategy, engineering, marketing, analytics, and AI operations."
            action={
              <Button to="/services/growth-teams" variant="secondary">
                Explore Growth Teams
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {growthTeams.map((team, idx) => (
              <RevealOnScroll key={team.slug} delay={idx * 45}>
                <Link
                  to={`/services/growth-teams/${team.slug}`}
                  className="card-surface-hover group flex h-full flex-col p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand font-display text-xs font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy group-hover:text-brand transition-colors">
                    {team.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                    {team.summary}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-brand">
                    View Team Scope
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Digital solutions tailored to sector realities."
            description="From healthcare compliance and SaaS activation to global manufacturing portals and retail conversion."
            action={
              <Button to="/industries" variant="secondary">
                All 9 Industries
              </Button>
            }
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="card-surface-hover group flex items-start gap-4 p-5 sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon name={ind.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy group-hover:text-brand transition-colors">
                    {ind.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-body-slate sm:text-sm">
                    {ind.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR WORK */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Work"
            title="Selected sample &amp; demo project blueprints."
            description="Every entry below is clearly labelled Sample / Demo until verified client launches are published. Filter by project type to explore our architecture."
            action={
              <Button to="/work" variant="secondary">
                View Full Portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {workCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  workFilter === cat
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-white text-body-slate hover:border-brand/40 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredWork.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE US */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built for reliability, transparency, and measurable momentum."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: SEE HOW WE WORK (7 Exact Steps + View Our Process Button) */}
      <ProcessSteps bgClass="bg-surface" showProcessButton />

      {/* SECTION 9: CASE STUDIES */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Case Studies"
            title="Structured problem-to-solution case study frameworks."
            description="Sample blueprints demonstrating how we document client problems, technical architecture, features, and verified outcomes without fabricated statistics."
            action={
              <Button to="/work" variant="secondary">
                All Case Studies
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudyHighlights.map((cs) => (
              <article
                key={cs.slug}
                className="card-surface-hover flex h-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="blue">{cs.category}</Badge>
                  <span className="text-[11px] font-medium text-muted">Sample / Demo</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">
                  {cs.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm text-body-slate flex-1">
                  <p>
                    <strong className="text-navy">Problem:</strong> {cs.problem}
                  </p>
                  <p>
                    <strong className="text-navy">Solution:</strong> {cs.solution}
                  </p>
                </div>
                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    to={`/work/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    Read Case Study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CLIENT TESTIMONIALS (Labelled Placeholders Only) */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Client Testimonials"
            title="Verified client feedback slots (placeholders until approved)."
            description="We never publish invented reviews. Replace these cards with approved client testimonials after project sign-off."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {placeholderTestimonials.map((item, idx) => (
              <TestimonialCard
                key={idx}
                label="Placeholder Testimonial"
                quote={item.quote}
                author={item.author}
                role={item.role}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: BOOK A CALL CTA */}
      <CtaSection />

      {/* SECTION 12: FAQs */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="FAQs"
              title="Common questions about working with our global team."
              align="center"
            />
            <div className="mt-10">
              <FaqAccordion items={siteConfig.homeFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: PROFESSIONAL FOOTER (rendered by Layout) */}
    </>
  );
}
