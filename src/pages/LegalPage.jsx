import { legalPages } from '../data/legalData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Badge } from '../components/ui/Badge';

export function LegalPage({ pageKey }) {
  const page = legalPages[pageKey];

  if (!page) return null;

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-18">
        <div className="container-site max-w-4xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: page.title }]} />
          <Badge tone="neutral" className="mb-4">
            Placeholder Legal Document — Review Before Launch
          </Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-4 text-sm text-muted">Last updated: {page.lastUpdated}</p>
          <p className="mt-5 text-base leading-relaxed text-body-slate sm:text-lg">
            {page.summary}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl space-y-10">
          {page.sections.map((section) => (
            <div key={section.heading} className="border-b border-line pb-8 last:border-b-0">
              <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-body-slate sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
