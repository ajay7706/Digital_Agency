import { Compass, Target, CheckCircle2 } from 'lucide-react';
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
      {/* Agency Intro */}
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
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
                alt="Creative marketing and strategy team collaborating in a bright modern office"
                aspect="aspect-[16/11]"
                containerClassName="rounded-3xl border border-line"
                eager
                fallbackLabel="Agency Studio Placeholder"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white">
        <div className="container-site">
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

          {/* Our Approach */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Our Approach"
              title="How creative craft and commercial discipline stay aligned."
              description="Three operating principles guide every production shoot, campaign launch, and analytics sprint."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {teamData.approach.map((item) => (
                <div key={item.title} className="rounded-2xl border border-line bg-surface p-7">
                  <CheckCircle2 className="h-5 w-5 text-brand" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body-slate">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Four-step Working Process */}
      <ProcessSteps bgClass="bg-surface" />

      {/* Team Member Cards */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Leadership &amp; Team"
            title="Meet the specialists behind the work."
            description="All names, titles, portraits, and biographies below are editable placeholders ready to be replaced with your team details."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamData.members.map((member, idx) => (
              <RevealOnScroll key={member.id} delay={idx * 45}>
                <TeamCard member={member} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
