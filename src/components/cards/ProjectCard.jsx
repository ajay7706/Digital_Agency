import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { Badge } from '../ui/Badge';

export function ProjectCard({ project }) {
  return (
    <article className="card-surface-hover group flex h-full flex-col overflow-hidden">
      <Link to={`/work/${project.slug}`} className="relative block">
        <SmartImage
          src={project.image}
          alt={project.alt}
          aspect="aspect-[16/10]"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackLabel={project.title}
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {project.isSample && <Badge tone="concept">Sample / Demo</Badge>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
          {project.category}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-navy">
          <Link
            to={`/work/${project.slug}`}
            className="transition-colors hover:text-brand"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
          {project.shortDescription}
        </p>

        {project.technologies && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-brand"
          >
            View Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
