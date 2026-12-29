import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { industries } from '../data/industriesData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { CtaSection } from '../components/sections/CtaSection';

export function IndustriesPage() {
  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Industries We Serve
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Technology and growth systems shaped for your sector.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Explore how we apply software engineering, AI automation, dedicated growth teams, digital marketing, and cloud reliability across nine core industries.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <article key={ind.slug} className="card-surface-hover flex h-full flex-col p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <ServiceIcon name={ind.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                  {ind.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                  {ind.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink">
                  {ind.solutions.slice(0, 3).map((sol) => (
                    <li key={sol} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    Explore {ind.name} Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
