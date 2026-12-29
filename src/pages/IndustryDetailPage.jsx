import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, AlertCircle, ArrowUpRight } from 'lucide-react';
import { getIndustryBySlug, industries } from '../data/industriesData';
import { serviceCategories } from '../data/servicesData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function IndustryDetailPage() {
  const { industrySlug } = useParams();
  const industry = getIndustryBySlug(industrySlug);

  if (!industry) return <NotFoundPage />;

  const relatedCategories = serviceCategories.filter((cat) =>
    industry.relatedCategorySlugs.includes(cat.slug)
  );
  const otherIndustries = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Industries', to: '/industries' },
              { label: industry.name },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <ServiceIcon name={industry.icon} className="h-6 w-6" />
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
              Digital Solutions for {industry.name}
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              {industry.shortDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button to="/book-a-call" size="lg">
                Book a Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/work" variant="secondary" size="lg">
                Explore Sample Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <div className="card-surface p-7 sm:p-9">
            <div className="flex items-center gap-2.5 text-navy">
              <AlertCircle className="h-5 w-5 text-brand" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold">Common Challenges</h2>
            </div>
            <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-body-slate">
              {industry.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand/25 bg-brand-soft p-7 sm:p-9">
            <h2 className="font-display text-2xl font-bold text-navy">
              How We Help {industry.name} Teams
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-ink">
              {industry.solutions.map((sol) => (
                <li key={sol} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Recommended Service Pillars
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                className="card-surface-hover group flex flex-col p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <ServiceIcon name={cat.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy group-hover:text-brand">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-body-slate">{cat.shortDescription}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-brand">
                  View Category <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Other Industries
            </p>
            <div className="flex flex-wrap gap-2">
              {otherIndustries.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-navy hover:border-brand hover:text-brand"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
