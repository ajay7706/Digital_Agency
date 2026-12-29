import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export function CtaSection({
  eyebrow = 'Ready to Scale?',
  title = 'Book a discovery call with our technology & growth team.',
  description = 'Discuss your goals, timeline, and ideal service mix—whether you need a custom platform, AI automation, a dedicated Growth Team, or reliable cloud support.',
  primaryLabel = 'Book a Call',
  primaryTo = '/book-a-call',
  secondaryLabel = 'Get Started',
  secondaryTo = '/contact',
}) {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="rounded-3xl bg-navy px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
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
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
