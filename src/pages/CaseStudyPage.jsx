import { Link, useParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { getWorkBySlug } from '../data/workData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Badge } from '../components/ui/Badge';
import { SmartImage } from '../components/ui/SmartImage';
import { CtaSection } from '../components/sections/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getWorkBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Work', to: '/work' },
              { label: project.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 mb-5">
            {project.isConceptWork && <Badge tone="navy">Concept Work</Badge>}
            <Badge tone="blue">{project.category}</Badge>
          </div>

          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
            {project.title}
          </h1>

          <div className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Client Name
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-navy">
                {project.clientName}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Primary Category
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-navy">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Disciplines Shown
              </p>
              <p className="mt-1.5 text-sm font-medium text-body-slate">
                {project.servicesUsed.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Visual */}
      <section className="bg-white pt-10 sm:pt-14">
        <div className="container-site">
          <SmartImage
            src={project.thumbnail}
            alt={project.alt}
            aspect="aspect-[16/9]"
            containerClassName="rounded-3xl border border-line"
            eager
            fallbackLabel={project.title}
          />
        </div>
      </section>

      {/* Overview, Challenge, What We Did */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Project Overview
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Aligning creative direction with channel execution.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-body-slate">
                  {project.overview}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Client Challenge
                </p>
                <p className="mt-3 text-base leading-relaxed text-body-slate">
                  {project.challenge}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  What We Did
                </p>
                <ul className="mt-4 space-y-3">
                  {project.approach.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-navy sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related Services Sidebar */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    Related Services
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">
                    Capabilities demonstrated
                  </h3>
                  <div className="mt-5 space-y-2.5">
                    {project.relatedServices.map((srv) => (
                      <Link
                        key={srv.to}
                        to={srv.to}
                        className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand"
                      >
                        <span>{srv.label}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" />
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-body-slate hover:text-navy"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to all projects
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Project Visuals Gallery */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Project Visuals
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Selected frames &amp; layout direction
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {project.visuals.map((vis) => (
              <figure key={vis.caption} className="card-surface overflow-hidden">
                <SmartImage
                  src={vis.src}
                  alt={vis.alt}
                  aspect="aspect-[4/3]"
                  fallbackLabel={vis.caption}
                />
                <figcaption className="px-5 py-4 text-xs font-medium text-body-slate">
                  {vis.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Performance Chart (Explicitly Labelled Illustrative Placeholder) */}
      <section className="section-padding border-t border-line bg-white">
        <div className="container-site">
          <div className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Badge tone="navy" className="mb-3">
                  Placeholder Data — Not Actual Client Results
                </Badge>
                <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  {project.chartTitle}
                </h2>
                <p className="mt-2 text-sm text-body-slate">{project.chartSubtitle}</p>
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {project.chartMetrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-line bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                    {m.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-navy">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-body-slate">{m.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-white p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-navy">
                  Target Trajectory Model vs. Baseline Index
                </span>
                <div className="flex items-center gap-4 text-body-slate">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                    Illustrative Model
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    Baseline Index
                  </span>
                </div>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={project.chartData}
                    margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="modelFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="period" tick={{ fill: '#475569', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '0.75rem',
                        border: '1px solid #E5E7EB',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="baseline"
                      name="Baseline (Placeholder)"
                      stroke="#94A3B8"
                      strokeWidth={2}
                      fill="#E5E7EB"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="targetModel"
                      name="Target Model (Placeholder)"
                      stroke="#3B82F6"
                      strokeWidth={2.5}
                      fill="url(#modelFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Build Something Real"
        title="Want to apply this integrated framework to your brand?"
      />
    </>
  );
}
