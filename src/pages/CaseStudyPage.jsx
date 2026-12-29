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

  if (!project) return <NotFoundPage />;

  return (
    <>
      <section className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Work', to: '/work' },
              { label: project.title },
            ]}
          />

          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            {project.isSample && <Badge tone="navy">Sample / Demo Project</Badge>}
            <Badge tone="blue">{project.category}</Badge>
          </div>

          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl">
            {project.title}
          </h1>

          <div className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Reference Name
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-navy">
                {project.clientName}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Project Type
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-navy">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Technologies
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-white px-2.5 py-0.5 text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pt-10 sm:pt-14">
        <div className="container-site">
          <SmartImage
            src={project.image}
            alt={project.alt}
            aspect="aspect-[16/9]"
            containerClassName="rounded-3xl border border-line"
            eager
            fallbackLabel={project.title}
          />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="space-y-9 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Project Overview
              </p>
              <p className="mt-3 text-base leading-relaxed text-body-slate">
                {project.overview}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-display text-lg font-bold text-navy">Client Problem</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-6">
                <h2 className="font-display text-lg font-bold text-navy">Solution</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">Design Approach</h2>
              <p className="mt-2.5 text-base leading-relaxed text-body-slate">
                {project.designApproach}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">Key Features</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-surface p-4 text-sm font-medium text-ink"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Related Services
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  Capabilities used in this blueprint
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
                Back to Our Work
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Honest Illustrative Results Framework */}
      <section className="section-padding border-t border-line bg-surface">
        <div className="container-site">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
            <Badge tone="navy" className="mb-3">
              Illustrative Framework — Not Verified Client Metrics
            </Badge>
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              Performance Tracking Structure
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-body-slate">
              {project.resultsNote}
            </p>

            <div className="mt-7 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={project.chartData}
                  margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="gvasFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2463A6" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#2463A6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="period" tick={{ fill: '#4B5B6B', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '0.75rem',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="baseline"
                    name="Baseline (Sample)"
                    stroke="#64748B"
                    strokeWidth={2}
                    fill="#E2E8F0"
                    fillOpacity={0.35}
                  />
                  <Area
                    type="monotone"
                    dataKey="targetModel"
                    name="Target Model (Sample)"
                    stroke="#2463A6"
                    strokeWidth={2.5}
                    fill="url(#gvasFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
