import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { siteConfig } from '../../data/siteConfig';

export function CtaSection({
  eyebrow = 'Start a Conversation',
  title = 'Ready to align creative production and measurable growth?',
  description = 'Book a free, no-obligation consultation to walk through your goals, current channels, and what a unified studio-and-performance roadmap could look like.',
  primaryLabel = siteConfig.primaryCta.label,
  primaryTo = siteConfig.primaryCta.to,
  secondaryLabel = siteConfig.secondaryCta.label,
  secondaryTo = siteConfig.secondaryCta.to,
}) {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="rounded-3xl bg-navy px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
            {eyebrow}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to={primaryTo} size="lg" variant="primary" className="w-full sm:w-auto">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
            {secondaryLabel && (
              <Button
                to={secondaryTo}
                size="lg"
                variant="outlineLight"
                className="w-full sm:w-auto"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
