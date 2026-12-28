import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ArrowUpRight } from 'lucide-react';
import {
  getCategoryBySlug,
  getPriorityServicesForCategory,
  serviceCategories,
} from '../data/servicesData';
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

  if (!category) {
    return <NotFoundPage />;
  }

  const publishedServices = getPriorityServicesForCategory(category.slug);
  const relatedWork = workProjects.filter((w) =>
    category.relatedWorkSlugs.includes(w.slug)
  );
  const otherCategories = serviceCategories.filter(
    (c) => c.slug !== category.slug
  );

  return (
    <>
      {/* Category Hero */}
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
              <Badge tone="blue">{category.badge}</Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
                {category.title}
              </h1>
              <p className="text-base leading-relaxed text-body-slate sm:text-lg">
                {category.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button to="/contact" size="lg">
                  Book a Free Consultation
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

      {/* Problems We Solve */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Problems We Solve"
            title={`Where most brands lose momentum in ${category.shortTitle}.`}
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

      {/* Services Included + Priority Service Detail Links */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Services Included"
            title={`Full capability scope inside ${category.title}.`}
            description="Priority services below have dedicated deep-dive pages. All additional specialist capabilities remain available under this category."
          />

          {publishedServices.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {publishedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  to={`/services/${category.slug}/${srv.slug}`}
                  className="card-surface-hover group flex items-start justify-between gap-4 p-6 sm:p-7"
                >
                  <div className="space-y-2">
                    <Badge tone="blue">Dedicated Service Page</Badge>
                    <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-body-slate">
                      {srv.summary}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-navy transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.servicesIncluded.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-line bg-white p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-body-slate">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Deliverables
              </p>
              <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
                Tangible outputs you own outright.
              </h2>
              <p className="text-sm leading-relaxed text-body-slate sm:text-base">
                Every engagement is scoped with clear milestone deliverables, structured handovers, and transparent ownership of creative files, accounts, and data.
              </p>
            </div>
            <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
              {category.deliverables.map((del) => (
                <div
                  key={del}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy">{del}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <ProcessSteps bgClass="bg-surface" />

      {/* Related Sample Work */}
      {relatedWork.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-site">
            <SectionHeading
              eyebrow="Related Sample Work"
              title="Concept demonstrations featuring this discipline."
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

      {/* FAQs */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="FAQs"
              title={`Common questions about ${category.shortTitle}.`}
              align="center"
            />
            <div className="mt-10">
              <FaqAccordion items={category.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Browse other categories */}
      <section className="border-t border-line bg-white py-12">
        <div className="container-site">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Explore Other Categories
          </p>
          <div className="flex flex-wrap gap-2.5">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-brand hover:text-brand"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={`Start with ${category.shortTitle}`}
        title={`Ready to scope your ${category.shortTitle.toLowerCase()} programme?`}
      />
    </>
  );
}
