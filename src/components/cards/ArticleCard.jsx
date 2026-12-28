import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { Badge } from '../ui/Badge';

export function ArticleCard({ article, featured = false }) {
  if (featured) {
    return (
      <article className="card-surface-hover group grid overflow-hidden lg:grid-cols-12">
        <Link to={`/insights/${article.slug}`} className="lg:col-span-7 block">
          <SmartImage
            src={article.image}
            alt={article.alt}
            aspect="aspect-[16/10] lg:aspect-auto lg:h-full"
            containerClassName="h-full"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
            fallbackLabel={article.title}
          />
        </Link>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="blue">Featured Article</Badge>
            <span className="text-xs font-medium text-muted">{article.category}</span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-navy sm:text-3xl">
            <Link
              to={`/insights/${article.slug}`}
              className="transition-colors hover:text-brand"
            >
              {article.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-body-slate sm:text-base">
            {article.excerpt}
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-muted">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{article.date}</span>
            <span>&middot;</span>
            <span>{article.readTime}</span>
          </div>
          <div className="mt-6">
            <Link
              to={`/insights/${article.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
            >
              Read More
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-surface-hover group flex h-full flex-col overflow-hidden">
      <Link to={`/insights/${article.slug}`} className="block">
        <SmartImage
          src={article.image}
          alt={article.alt}
          aspect="aspect-[16/10]"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackLabel={article.title}
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-[0.1em] text-brand">
            {article.category}
          </span>
          <span className="text-muted">{article.date}</span>
        </div>
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-navy sm:text-xl">
          <Link
            to={`/insights/${article.slug}`}
            className="transition-colors hover:text-brand"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
          {article.excerpt}
        </p>
        <div className="mt-auto pt-5">
          <Link
            to={`/insights/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-brand"
          >
            Read More
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
