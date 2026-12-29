import { useMemo, useState } from 'react';
import { workProjects, workCategories } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProjectCard } from '../components/cards/ProjectCard';
import { CtaSection } from '../components/sections/CtaSection';

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return workProjects;
    return workProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Work' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Our Work &amp; Portfolio
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Web, SaaS, Mobile, Analytics &amp; AI project blueprints.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Every project below is clearly marked <strong className="text-navy">Sample / Demo</strong> until verified live client launches and approved metrics are supplied.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap gap-2">
            {workCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeCategory === cat
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-surface text-body-slate hover:border-brand/40 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
