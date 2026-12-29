import { Compass, Target, CheckCircle2, Globe2 } from 'lucide-react';
import { teamData } from '../data/teamData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeamCard } from '../components/cards/TeamCard';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { CtaSection } from '../components/sections/CtaSection';
import { SmartImage } from '../components/ui/SmartImage';
import { RevealOnScroll } from '../components/ui/RevealOnScroll';

export function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {teamData.intro.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
                {teamData.intro.title}
              </h1>
              <p className="text-base leading-relaxed text-body-slate sm:text-lg">
                {teamData.intro.body}
              </p>
            </div>
            <div className="lg:col-span-6">
              <SmartImage
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                alt="Technology and digital growth specialists collaborating"
                aspect="aspect-[16/11]"
                containerClassName="rounded-3xl border border-line"
                eager
                fallbackLabel="Agency Team"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Story, Vision & Mission */}
      <section className="section-padding bg-white">
        <div className="container-site space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {teamData.story.title}
            </p>
            {teamData.story.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-body-slate sm:text-lg">
                {p}
              </p>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface p-8 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                {teamData.vision.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-body-slate">
                {teamData.vision.text}
              </p>
            </div>

            <div className="card-surface p-8 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                {teamData.mission.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-body-slate">
                {teamData.mission.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Global Working Approach */}
      <section className="section-padding border-y border-line bg-surface">
        <div className="container-site space-y-14">
          <div>
            <SectionHeading
              eyebrow="Our Values"
              title="Operating principles behind every engagement."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamData.values.map((val) => (
                <div key={val.title} className="card-surface p-6">
                  <CheckCircle2 className="h-5 w-5 text-brand" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-slate">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Global Working Approach
                </h2>
                <p className="text-sm text-body-slate">
                  Structured async delivery paired with overlapping live meeting hours.
                </p>
              </div>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {teamData.globalWorkingApproach.map((item) => (
                <div key={item.region} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="font-display text-sm font-bold text-navy">{item.region}</p>
                  <p className="mt-1 text-xs leading-relaxed text-body-slate">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Cards */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the specialists behind delivery."
            description="Names, portraits, and biographies below are editable placeholders ready for approved team profiles."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamData.members.map((member, idx) => (
              <RevealOnScroll key={member.id} delay={idx * 40}>
                <TeamCard member={member} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps bgClass="bg-surface" showProcessButton />
      <CtaSection />
    </>
  );
}
