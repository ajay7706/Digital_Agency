import { SmartImage } from '../ui/SmartImage';

export function TeamCard({ member }) {
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <SmartImage
        src={member.image}
        alt={member.alt}
        aspect="aspect-[4/4]"
        className="object-top"
        fallbackLabel={member.name}
      />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-navy">
          {member.name}
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-brand">
          {member.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-body-slate">
          {member.bio}
        </p>
        {member.specialties && (
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {member.specialties.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-body-slate"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
