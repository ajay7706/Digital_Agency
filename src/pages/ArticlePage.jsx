import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react';
import { articles, getArticleBySlug } from '../data/insightsData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Badge } from '../components/ui/Badge';
import { SmartImage } from '../components/ui/SmartImage';
import { ArticleCard } from '../components/cards/ArticleCard';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function ArticlePage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article className="bg-white">
        <header className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20">
          <div className="container-site max-w-4xl">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Insights', to: '/insights' },
                { label: article.category },
              ]}
            />
            <Badge tone="blue" className="mb-4">
              {article.category}
            </Badge>
            <h1 className="font-display text-3xl font-extrabold leading-[1.12] text-navy sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-body-slate sm:text-xl">
              {article.excerpt}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-line pt-6 text-sm text-body-slate">
              <span className="inline-flex items-center gap-2 font-medium text-navy">
                <User className="h-4 w-4 text-brand" aria-hidden="true" />
                {article.author.name}
                <span className="text-muted font-normal">({article.author.role})</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-muted" aria-hidden="true" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container-site max-w-4xl pt-10 sm:pt-12">
          <SmartImage
            src={article.image}
            alt={article.alt}
            aspect="aspect-[16/9]"
            containerClassName="rounded-3xl border border-line"
            eager
            fallbackLabel={article.title}
          />
        </div>

        <div className="container-site max-w-3xl py-12 sm:py-16 space-y-6">
          {article.content.map((block, idx) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={idx}
                  className="pt-4 font-display text-2xl font-bold leading-snug text-navy"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <p
                key={idx}
                className="text-base leading-[1.8] text-body-slate sm:text-lg"
              >
                {block.text}
              </p>
            );
          })}

          <div className="pt-8 border-t border-line">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all Insights
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <h2 className="mb-8 font-display text-2xl font-bold text-navy sm:text-3xl">
            Related Articles
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
