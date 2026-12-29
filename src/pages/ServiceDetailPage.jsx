import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, AlertCircle, Lightbulb, ArrowUpRight } from 'lucide-react';
import { getServiceBySlugs } from '../data/servicesData';
import { workProjects } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProjectCard } from '../components/cards/ProjectCard';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams();
  const data = getServiceBySlugs(categorySlug, serviceSlug);

  if (!data) return <NotFoundPage />;

  const { category, ...service } = data;
  const siblingServices = category.services.filter((s) => s.slug !== service.slug);
  const relatedWork = workProjects.filter((w) =>
    category.relatedWorkSlugs.includes(w.slug)
  );

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: category.title, to: `/services/${category.slug}` },
              { label: service.name },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <Badge tone="blue">{category.title}</Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
              {service.name}
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              {service.summary}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button to="/book-a-call" size="lg">
                Book a Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to={`/services/${category.slug}`} variant="secondary" size="lg">
                Back to {category.shortTitle}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="card-surface p-7 sm:p-9">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-navy">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy">
              The Problem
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
              Our Approach
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {service.solution}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="What's Included"
              title="Structured scope aligned to measurable outcomes."
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-sm text-ink"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy p-7 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                Deliverables
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                What you receive
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button to="/contact" variant="primary" className="w-full">
                  Get a Tailored Proposal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedWork.length > 0 && (
        <section className="section-padding border-t border-line bg-white">
          <div className="container-site">
            <SectionHeading
              eyebrow="Sample Work"
              title="Related demo blueprints."
              action={<Button to="/work" variant="secondary">View All Work</Button>}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedWork.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            More in {category.title}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {siblingServices.map((sib) => (
              <Link
                key={sib.slug}
                to={`/services/${category.slug}/${sib.slug}`}
                className="card-surface-hover group flex items-center justify-between gap-3 px-5 py-4"
              >
                <span className="font-display text-sm font-bold text-navy group-hover:text-brand">
                  {sib.name}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
