import { articles } from '../data/insightsData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ArticleCard } from '../components/cards/ArticleCard';
import { CtaSection } from '../components/sections/CtaSection';

export function InsightsPage() {
  const featured = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a.slug !== featured.slug);

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Insights &amp; Editorial
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Practical thinking on brand, content, search, and performance.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Clear, jargon-free articles structured for easy CMS and MongoDB integration as your editorial library grows.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site space-y-12">
          <ArticleCard article={featured} featured />

          <div className="border-t border-line pt-12">
            <h2 className="mb-8 font-display text-2xl font-bold text-navy sm:text-3xl">
              Latest Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
