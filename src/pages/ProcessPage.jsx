import { Check, MessageSquare, ShieldCheck, RefreshCw, Wrench } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CtaSection } from '../components/sections/CtaSection';

const operatingStandards = [
  {
    icon: MessageSquare,
    title: 'Client Communication',
    text: 'Dedicated async channels (Slack or email), weekly sprint updates, recorded Loom-style walkthroughs, and scheduled milestone calls across India, USA, UK, Canada, Australia, and UAE timezones.',
  },
  {
    icon: RefreshCw,
    title: 'Approvals & Revisions',
    text: 'Every major stage closes with explicit written sign-off. Design and copy stages include structured consolidated revision rounds to prevent scope drift and keep launch dates predictable.',
  },
  {
    icon: ShieldCheck,
    title: 'Testing & Quality Assurance',
    text: 'Before launch, we verify responsive breakpoints, forms, browser rendering, page speed, SEO tags, redirects, SSL certificates, and basic security headers.',
  },
  {
    icon: Wrench,
    title: 'Delivery, Maintenance & Support',
    text: 'Go-live includes full repository/cloud ownership handover, training documentation, automated backups, and optional SLA-backed ongoing maintenance and technical support.',
  },
];

export function ProcessPage() {
  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'See How We Work' }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              See How We Work
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              A clear seven-stage client journey built for global teams.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              From your first discovery call through QA, deployment, and post-launch growth, every stage has defined deliverables, transparent communication, and formal approvals.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Vertical Timeline */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-5xl">
          <div className="relative space-y-8 before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-line md:before:left-8">
            {siteConfig.processSteps.map((step) => (
              <div key={step.number} className="relative pl-14 md:pl-24">
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-display text-sm font-bold text-white shadow-sm md:h-16 md:w-16 md:text-lg">
                  {step.number}
                </span>
                <div className="card-surface p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-body-slate sm:text-base">
                    {step.summary}
                  </p>

                  <div className="mt-6 grid gap-5 border-t border-line pt-6 md:grid-cols-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                        Key Deliverables
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-ink">
                        {step.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        Communication
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-body-slate">
                        {step.communication}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        Stage Approval
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-body-slate">
                        {step.approval}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Standards */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Governance &amp; Care"
            title="How we keep international delivery predictable."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {operatingStandards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
