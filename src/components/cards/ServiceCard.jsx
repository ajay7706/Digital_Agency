import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { ServiceIcon } from '../ui/ServiceIcon';

export function ServiceCard({ category, variant = 'compact' }) {
  if (variant === 'detailed') {
    return (
      <article className="card-surface-hover group flex h-full flex-col overflow-hidden">
        <div className="relative">
          <SmartImage
            src={category.image}
            alt={category.alt}
            aspect="aspect-[16/10]"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
            fallbackLabel={category.title}
          />
          <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/60 bg-white/95 text-brand shadow-sm backdrop-blur-sm">
            <ServiceIcon name={category.icon} className="h-5 w-5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
            Category {category.code} &middot; {category.badge}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-navy">
            {category.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-body-slate">
            {category.shortDescription}
          </p>

          <ul className="mt-5 space-y-2 border-t border-line pt-5">
            {category.services.map((service) => (
              <li key={service.slug} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <Link
                  to={`/services/${category.slug}/${service.slug}`}
                  className="text-ink transition-colors hover:text-brand hover:underline"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              to={`/services/${category.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors group-hover:text-brand"
            >
              Explore Category
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link
      to={`/services/${category.slug}`}
      className="card-surface-hover group flex h-full flex-col p-6 sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <ServiceIcon name={category.icon} className="h-5 w-5" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          {category.services.length} Services
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl font-bold text-navy transition-colors group-hover:text-brand">
        {category.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
        {category.shortDescription}
      </p>

      <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-xs text-ink">
        {category.services.slice(0, 4).map((srv) => (
          <li key={srv.slug} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
            <span>{srv.name}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
        <span>Explore Services</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
