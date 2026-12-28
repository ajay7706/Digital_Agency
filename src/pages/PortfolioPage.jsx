import { useEffect, useMemo, useState } from 'react';
import { Play, X, Film, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioFilters, portfolioItems } from '../data/portfolioData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SmartImage } from '../components/ui/SmartImage';
import { Badge } from '../components/ui/Badge';
import { CtaSection } from '../components/sections/CtaSection';

export function PortfolioPage() {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const matchType = selectedType === 'All' || item.type === selectedType;
      const matchIndustry =
        selectedIndustry === 'All' || item.industry === selectedIndustry;
      return matchType && matchIndustry;
    });
  }, [selectedType, selectedIndustry]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  useEffect(() => {
    function handleKey(e) {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filteredItems.length]);

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Photography &amp; Video Portfolio
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Visual craft built for brand storytelling and ad feeds.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Filter by project type or industry. Click any image to open the high-resolution lightbox or preview video reel frames. Demonstration items are labelled Concept Work.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Responsive Gallery */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Project Type
              </p>
              <div className="flex flex-wrap gap-2">
                {portfolioFilters.types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setSelectedType(type);
                      setActiveIndex(null);
                    }}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                      selectedType === type
                        ? 'border-navy bg-navy text-white'
                        : 'border-line bg-white text-body-slate hover:border-brand/40 hover:text-navy'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 lg:min-w-[16rem]">
              <label
                htmlFor="industry-filter"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Industry
              </label>
              <select
                id="industry-filter"
                value={selectedIndustry}
                onChange={(e) => {
                  setSelectedIndustry(e.target.value);
                  setActiveIndex(null);
                }}
                className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium text-navy focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              >
                {portfolioFilters.industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind === 'All' ? 'All Industries' : ind}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-muted">
            <span>
              Showing <strong className="text-navy">{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            {(selectedType !== 'All' || selectedIndustry !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedType('All');
                  setSelectedIndustry('All');
                }}
                className="font-semibold text-brand hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-line bg-surface p-12 text-center">
              <p className="font-display text-lg font-bold text-navy">
                No portfolio items match this filter combination.
              </p>
              <p className="mt-2 text-sm text-body-slate">
                Try switching back to All project types or another industry.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="card-surface-hover group flex flex-col overflow-hidden text-left"
                >
                  <div className="relative w-full">
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      aspect="aspect-[4/3]"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                      fallbackLabel={item.title}
                    />
                    {item.mediaKind === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-navy/25 transition-colors group-hover:bg-navy/35">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform duration-200 group-hover:scale-105">
                          <Play className="ml-0.5 h-5 w-5 fill-navy" aria-hidden="true" />
                        </span>
                      </div>
                    )}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <Badge tone="concept">{item.type}</Badge>
                      {item.mediaKind === 'video' && (
                        <Badge tone="navy">{item.duration}</Badge>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
                      {item.industry}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-navy group-hover:text-brand transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-body-slate">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection
        eyebrow="Commission a Shoot"
        title="Planning your next product, editorial, or brand film production?"
        description="Tell us your shot list, channels, and launch date. Our producers will share a clear treatment and schedule."
      />

      {/* Lightbox / Video Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-navy/70 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length)
                  }
                  aria-label="Previous item"
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy/70 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                  aria-label="Next item"
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy/70 text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="bg-slate-950">
              {activeItem.mediaKind === 'video' ? (
                <div className="relative aspect-video w-full">
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="h-full w-full object-cover opacity-45"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                      <Film className="h-6 w-6" />
                    </span>
                    <p className="font-display text-xl font-bold">
                      Video Player Placeholder — {activeItem.duration}
                    </p>
                    <p className="max-w-md text-xs text-slate-300">
                      Attach a Vimeo, YouTube, Mux, or self-hosted MP4 URL to enable live playback for this portfolio item.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex max-h-[72vh] items-center justify-center">
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="max-h-[72vh] w-full object-contain"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-white">
              <div>
                <h3 className="font-display text-base font-bold sm:text-lg">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-slate-300">{activeItem.caption}</p>
              </div>
              <div className="flex gap-2">
                <Badge tone="navy">{activeItem.type}</Badge>
                <Badge tone="navy">{activeItem.industry}</Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
