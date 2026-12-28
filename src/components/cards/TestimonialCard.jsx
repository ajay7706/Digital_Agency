import { Quote } from 'lucide-react';
import { Badge } from '../ui/Badge';

/**
 * Clearly labelled placeholder testimonial card.
 * Replace with approved, verified client quotes before launch.
 */
export function TestimonialCard({ label = 'Placeholder Testimonial', quote, author, role }) {
  return (
    <figure className="card-surface flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <Quote className="h-5 w-5 text-brand/60" aria-hidden="true" />
        <Badge tone="neutral">{label}</Badge>
      </div>
      <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-body-slate sm:text-base italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <p className="font-display text-sm font-semibold text-navy">{author}</p>
        <p className="text-xs text-muted">{role}</p>
      </figcaption>
    </figure>
  );
}
