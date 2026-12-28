import { serviceCategories } from '../data/servicesData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { CtaSection } from '../components/sections/CtaSection';
import { RevealOnScroll } from '../components/ui/RevealOnScroll';

export function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-18 lg:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Services Overview
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Six integrated capabilities designed to grow your brand.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Choose a standalone discipline or combine studio production, search, paid media, social, and analytics under one cohesive plan. Every service category below links to its dedicated template page.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((category, idx) => (
              <RevealOnScroll key={category.slug} delay={idx * 45}>
                <ServiceCard category={category} variant="detailed" />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps bgClass="bg-surface" />
      <CtaSection />
    </>
  );
}
