import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export function ProcessSteps({
  eyebrow = 'See How We Work',
  title = 'Seven transparent stages from consultation to ongoing growth.',
  description = 'A structured, timezone-friendly client journey with clear deliverables, staging previews, quality assurance, and reliable post-launch support.',
  bgClass = 'bg-surface',
  showProcessButton = true,
}) {
  return (
    <section className={`section-padding border-y border-line ${bgClass}`}>
      <div className="container-site">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step) => (
            <div
              key={step.number}
              className="card-surface flex h-full flex-col p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft font-display text-sm font-bold text-brand">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body-slate">
                {step.summary}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-line pt-4 text-xs font-medium text-ink">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {showProcessButton && (
            <div className="flex flex-col justify-between rounded-2xl bg-navy p-6 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                  Full Client Journey
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  Explore deliverables, approvals &amp; SLA support.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  See exactly how we handle communication, revisions, QA testing, launches, and ongoing maintenance.
                </p>
              </div>
              <div className="pt-6">
                <Button
                  to="/process"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  View Our Process
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
