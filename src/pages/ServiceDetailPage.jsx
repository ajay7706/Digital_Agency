import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ArrowUpRight, AlertCircle, Lightbulb } from 'lucide-react';
import { getCategoryBySlug, getServiceBySlugs } from '../data/servicesData';
import { workProjects } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SmartImage } from '../components/ui/SmartImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { ProjectCard } from '../components/cards/ProjectCard';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams();
  const category = getCategoryBySlug(categorySlug);
  const service = getServiceBySlugs(categorySlug, serviceSlug);

  if (!category || !service) {
    return <NotFoundPage />;
  }

  const relatedWork = workProjects.filter((w) =>
    service.relatedWorkSlugs.includes(w.slug)
  );

  return (
    <>
      {/* Service-specific Hero */}
      <section className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: category.title, to: `/services/${category.slug}` },
              { label: service.title },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <Badge tone="blue">{service.eyebrow}</Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-base leading-relaxed text-body-slate sm:text-lg">
                {service.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button to="/contact" size="lg">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to={`/services/${category.slug}`}
                  variant="secondary"
                  size="lg"
                >
                  Back to {category.shortTitle}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SmartImage
                src={service.image}
                alt={service.alt}
                aspect="aspect-[16/10]"
                containerClassName="rounded-3xl border border-line"
                eager
                fallbackLabel={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface p-7 sm:p-9">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                The Challenge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-body-slate">
                {service.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-brand/25 bg-brand-soft p-7 sm:p-9">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                Our Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-navy/85">
                {service.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included & Deliverables */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="What's Included"
                title="Scope built for practical outcomes."
              />
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.whatsIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-sm text-navy"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy p-7 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
                  Deliverables
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  What you receive
                </h2>
                <ul className="mt-6 space-y-3.5 text-sm text-slate-200">
                  {service.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button to="/contact" variant="primary" className="w-full">
                    Request a Tailored Scope
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Service Process"
            title="Clear execution in four focused stages."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div key={item.step} className="rounded-2xl border border-line bg-surface p-6">
                <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body-slate">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Work */}
      {relatedWork.length > 0 && (
        <section className="section-padding border-t border-line bg-surface">
          <div className="container-site">
            <SectionHeading
              eyebrow="Sample Work"
              title="Related Concept Work."
              action={
                <Button to="/work" variant="secondary">
                  View All Work
                </Button>
              }
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {relatedWork.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs & Related Services */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="FAQs" title="Frequently asked questions." />
              <div className="mt-7">
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Related Services
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                Often paired together
              </h2>
              <div className="mt-6 space-y-3">
                {service.relatedServiceRefs.map((ref) => (
                  <Link
                    key={ref.slug}
                    to={`/services/${ref.categorySlug}/${ref.slug}`}
                    className="card-surface-hover group flex items-center justify-between gap-4 p-5"
                  >
                    <span className="font-display text-sm font-bold text-navy group-hover:text-brand">
                      {ref.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-brand" />
                  </Link>
                ))}
                <Link
                  to={`/services/${category.slug}`}
                  className="card-surface-hover group flex items-center justify-between gap-4 p-5 bg-surface"
                >
                  <span className="font-display text-sm font-bold text-navy group-hover:text-brand">
                    All {category.title} Services
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted group-hover:text-brand" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Enquire Now"
        title={`Discuss ${service.title} with our team.`}
      />
    </>
  );
}
