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
          <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/60 bg-white/95 text-navy shadow-sm backdrop-blur-sm">
            <ServiceIcon name={category.icon} className="h-5 w-5 text-brand" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
            {category.badge}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-navy">
            {category.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-body-slate sm:text-base">
            {category.shortDescription}
          </p>

          <ul className="mt-5 space-y-2 border-t border-line pt-5">
            {category.keyServices.map((service) => (
              <li
                key={service}
                className="flex items-start gap-2.5 text-sm text-navy"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{service}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              to={`/services/${category.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors group-hover:text-brand"
            >
              Explore Services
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
      className="card-surface-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="relative">
        <SmartImage
          src={category.image}
          alt={category.alt}
          aspect="aspect-[16/10]"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackLabel={category.title}
        />
        <span className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-navy shadow-sm">
          <ServiceIcon name={category.icon} className="h-4 w-4 text-brand" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand transition-colors">
          {category.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
          {category.shortDescription}
        </p>
        <div className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
          <span>Explore Services</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
