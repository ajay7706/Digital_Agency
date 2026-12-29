import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ArrowUpRight } from 'lucide-react';
import { getCategoryBySlug, serviceCategories } from '../data/servicesData';
import { workProjects } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SmartImage } from '../components/ui/SmartImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function ServiceCategoryPage() {
  const { categorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);

  if (!category) return <NotFoundPage />;

  const relatedWork = workProjects.filter((w) =>
    category.relatedWorkSlugs.includes(w.slug)
  );
  const otherCategories = serviceCategories.filter((c) => c.slug !== category.slug);

  return (
    <>
      <section className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: category.title },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <Badge tone="blue">
                Category {category.code} &middot; {category.badge}
              </Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
                {category.title}
              </h1>
              <p className="text-base leading-relaxed text-body-slate sm:text-lg">
                {category.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button to="/book-a-call" size="lg">
                  Book a Call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/work" variant="secondary" size="lg">
                  View Sample Work
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={category.image}
                alt={category.alt}
                aspect="aspect-[16/10]"
                containerClassName="rounded-3xl border border-line"
                eager
                fallbackLabel={category.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Inside Category */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Included Services"
            title={`Explore specialist services inside ${category.title}.`}
            description="Select any service below to review problems solved, deliverables, and how we execute."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {category.services.map((srv) => (
              <Link
                key={srv.slug}
                to={`/services/${category.slug}/${srv.slug}`}
                className="card-surface-hover group flex h-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand transition-colors">
                    {srv.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-brand" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                  {srv.summary}
                </p>
                <span className="mt-auto pt-5 text-xs font-semibold text-brand">
                  View Service Details
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Problems We Solve"
            title={`Where teams gain leverage with ${category.shortTitle}.`}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {category.problemsWeSolve.map((prob, idx) => (
              <div key={prob.title} className="card-surface p-6 sm:p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft font-display text-xs font-bold text-brand">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">
                  {prob.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                  {prob.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Deliverables
            </p>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              Clear outputs you own completely.
            </h2>
            <p className="text-sm leading-relaxed text-body-slate sm:text-base">
              Full code, cloud, data, and account ownership handed over cleanly with documentation.
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
            {category.deliverables.map((del) => (
              <div
                key={del}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="text-sm font-medium text-ink">{del}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps bgClass="bg-surface" showProcessButton />

      {relatedWork.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-site">
            <SectionHeading
              eyebrow="Related Sample Work"
              title="Demo blueprints featuring this pillar."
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
        <div className="container-site max-w-3xl">
          <SectionHeading eyebrow="FAQs" title={`${category.shortTitle} FAQs`} align="center" />
          <div className="mt-10">
            <FaqAccordion items={category.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10">
        <div className="container-site">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Other Service Categories
          </p>
          <div className="flex flex-wrap gap-2.5">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-navy hover:border-brand hover:text-brand"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
