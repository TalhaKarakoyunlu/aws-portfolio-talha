import { Link } from 'react-router-dom';
import { ButtonLink, Container, MonoLabel, Reveal, SectionHeading, TimelineRow } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { education } from '@/data/education';
import { sortedExperience } from '@/data/experience';
import { formatRange } from '@/data/localized';
import { skillGroups } from '@/data/profile';

const About = () => {
  const { locale, messages: m } = useLanguage();

  return (
    <main id="top" className="pb-24 pt-32 md:pt-40">
      <Container>
        <header className="grid items-end gap-10 border-b border-app-border pb-14 lg:grid-cols-12">
          <div className="animate-fade-up motion-reduce:animate-none lg:col-span-8">
            <MonoLabel className="text-[13px] text-app-accent">{m.about.kicker}</MonoLabel>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-app-heading md:text-[3.5rem]">
              {m.about.title}
            </h1>
          </div>
          <figure className="lg:col-span-3 lg:col-start-10">
            <img
              src="/Talha_photo.webp"
              alt={m.about.photoAlt}
              width={1200}
              height={1198}
              className="aspect-square w-40 rounded-xl border border-app-border bg-app-surface object-cover lg:w-full"
            />
          </figure>
        </header>

        <section className="grid gap-6 border-b border-app-border py-14 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-app-text lg:col-span-8 lg:col-start-4">
            <p>{m.about.p1}</p>
            <p className="text-app-muted">{m.about.p2}</p>
          </div>
        </section>

        <Reveal className="py-20">
          <SectionHeading index="01" title={m.about.experienceHeading} />
          <div className="border-t border-app-border">
            {sortedExperience().map((entry) => {
              const details = entry.details[locale];
              return (
                <TimelineRow
                  key={entry.id}
                  label={
                    <>
                      {formatRange(entry.start, entry.end, locale)}
                      {entry.note ? <span className="mt-1 block text-app-subtle/80">{entry.note[locale]}</span> : null}
                    </>
                  }
                >
                  <h3 className="text-lg font-semibold text-app-heading">
                    {entry.company[locale]} · {entry.role[locale]}
                  </h3>
                  {details.length > 1 ? (
                    <ul className="mt-4 max-w-3xl space-y-3">
                      {details.map((item) => (
                        <li key={item} className="relative pl-5 leading-relaxed text-app-muted">
                          <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-app-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 max-w-3xl leading-relaxed text-app-muted">{details[0]}</p>
                  )}
                  {entry.projectSlug ? (
                    <Link
                      to={`/projects/${entry.projectSlug}`}
                      className="mt-4 inline-block font-mono text-sm text-app-accent underline-offset-[6px] hover:underline"
                    >
                      {m.about.viewProject} →
                    </Link>
                  ) : null}
                </TimelineRow>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="border-t border-app-border py-20">
          <SectionHeading index="02" title={m.about.skillsHeading} />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <MonoLabel>{group.label[locale]}</MonoLabel>
                <ul className="mt-3 space-y-1.5 text-[15px]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="border-t border-app-border py-20">
          <SectionHeading index="03" title={m.about.educationHeading} />
          <div className="border-t border-app-border">
            {education.map((entry) => (
              <TimelineRow key={entry.id} label={formatRange(entry.start, entry.end, locale)}>
                <h3 className="text-lg font-semibold text-app-heading">{entry.school[locale]}</h3>
                <p className="mt-2 text-app-muted">
                  {[entry.degree[locale], entry.grade?.[locale]].filter(Boolean).join(' · ')}
                </p>
              </TimelineRow>
            ))}
          </div>
        </Reveal>

        <Reveal className="border-t border-app-border py-20">
          <SectionHeading index="04" title={m.about.lookingHeading} />
          <p className="max-w-3xl text-lg leading-relaxed text-app-text">{m.about.lookingBody}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6 rounded-xl border border-app-border bg-app-surface p-6 md:justify-between md:p-8">
            <div>
              <h2 className="text-xl font-semibold text-app-heading">{m.about.collaborateTitle}</h2>
              <p className="mt-2 text-app-muted">{m.about.collaborateBody}</p>
            </div>
            <ButtonLink to="/contact">{m.about.collaborateCta}</ButtonLink>
          </div>
        </Reveal>
      </Container>
    </main>
  );
};

export default About;
