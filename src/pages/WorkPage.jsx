import { useState } from 'react';
import { workProjects } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProjectCard } from '../components/cards/ProjectCard';
import { CtaSection } from '../components/sections/CtaSection';

export function WorkPage() {
  const categories = ['All', ...new Set(workProjects.map((p) => p.category))];
  const [active, setActive] = useState('All');

  const visible =
    active === 'All'
      ? workProjects
      : workProjects.filter((p) => p.category === active);

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Work' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Work &amp; Case Studies
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Concept Work and case study blueprints.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Every project below is explicitly labelled <strong className="text-navy">Concept Work</strong> to demonstrate how we structure creative, search, paid media, and analytics engagements—without fabricating client names or results.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active === cat
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-surface text-body-slate hover:border-brand/40 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
