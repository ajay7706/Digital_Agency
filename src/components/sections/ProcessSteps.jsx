import { siteConfig } from '../../data/siteConfig';
import { SectionHeading } from '../ui/SectionHeading';

export function ProcessSteps({
  eyebrow = 'How We Work',
  title = 'Four clear steps from brief to measurable growth.',
  description = 'One accountable team moving seamlessly from discovery and creative strategy into studio production, campaign execution, and ongoing optimisation.',
  bgClass = 'bg-surface',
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

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step) => (
            <div
              key={step.number}
              className="card-surface flex h-full flex-col p-6 sm:p-7"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft font-display text-sm font-bold text-brand">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                {step.summary}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-line pt-5 text-xs font-medium text-navy">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
