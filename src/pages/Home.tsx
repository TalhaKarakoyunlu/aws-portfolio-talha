import type { CSSProperties } from 'react';
import ProjectCard from '@/components/ProjectCard';
import {
  ButtonAnchor,
  ButtonLink,
  Container,
  MonoLabel,
  Reveal,
  SectionHeading,
  TextLink,
  TimelineRow,
} from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { education } from '@/data/education';
import { experience, sortedExperience } from '@/data/experience';
import { formatRange } from '@/data/localized';
import { contact, skillGroups } from '@/data/profile';
import { getProjects } from '@/data/projects';
import { getResumePath } from '@/data/resume';

const HOME_PROJECT_COUNT = 3;

/**
 * Staggered entrance for the hero's secondary elements. CSS-only, and never on the headline or
 * lead paragraph: those are the LCP candidates and must paint with the prerendered HTML.
 */
const enter = (step: number): { className: string; style: CSSProperties } => ({
  className: 'animate-fade-up motion-reduce:animate-none',
  style: { animationDelay: `${step * 80}ms` },
});

const Home = () => {
  const { locale, messages: m } = useLanguage();
  const projects = getProjects(locale);
  // Featured project first, then the newest others.
  const selected = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
  ].slice(0, HOME_PROJECT_COUNT);
  const graduation = education[0];

  type Stat = { label: string; value: string | number };
  const stats: Stat[] = [
    { label: m.home.statInternships, value: experience.filter((entry) => entry.kind === 'internship').length },
    { label: m.home.statProjects, value: projects.length },
    { label: m.home.statLayers, value: m.home.statLayersValue },
  ];
  if (graduation?.end) {
    stats.push({ label: m.home.statEducation, value: `${graduation.shortName[locale]} · ${graduation.end.slice(0, 4)}` });
  }

  return (
    <main id="top">
      <section className="relative overflow-hidden border-b border-app-border">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <Container className="relative pb-20 pt-36 md:pb-24 md:pt-44">
          <div style={enter(0).style} className={`${enter(0).className} flex flex-wrap items-center gap-3`}>
            <span className="inline-flex items-center gap-2 rounded-full border border-app-border-strong px-3 py-1.5 font-mono text-xs text-app-muted">
              <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-app-ok" />
              {m.home.heroStatus}
            </span>
            <MonoLabel className="text-[13px]">{m.home.heroRole}</MonoLabel>
          </div>

          <h1
            className={`mt-8 max-w-5xl text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.035em] text-app-heading sm:text-6xl lg:text-[4.75rem]`}
          >
            {m.home.heroTitle}
          </h1>

          <p
            className={`mt-8 max-w-2xl text-lg leading-relaxed text-app-muted md:text-[19px]`}
          >
            {m.home.heroLead}
          </p>

          <div style={enter(3).style} className={`${enter(3).className} mt-10 flex flex-wrap gap-3`}>
            <ButtonLink to="/projects">{m.home.primaryCta}</ButtonLink>
            <ButtonAnchor variant="secondary" href={getResumePath(locale)} download>
              {m.home.resumeCta}
            </ButtonAnchor>
          </div>

          <dl
            style={enter(4).style}
            className={`${enter(4).className} mt-16 grid grid-cols-2 border-l border-t border-app-border lg:grid-cols-4`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="border-b border-r border-app-border bg-app-bg/60 px-5 py-5 md:px-6">
                <dt className="font-mono text-xs text-app-subtle">{stat.label}</dt>
                <dd className="mt-1.5 text-xl font-semibold tracking-tight text-app-heading md:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="work" className="scroll-mt-16 border-b border-app-border py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              index="01"
              title={m.home.workHeading}
              action={<TextLink to="/projects">{m.home.allProjects} ({projects.length})</TextLink>}
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {selected.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-16 border-b border-app-border py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              index="02"
              title={m.home.experienceHeading}
              action={<TextLink to="/about">{m.home.moreAboutMe}</TextLink>}
            />
            <div className="border-t border-app-border">
              {sortedExperience().map((entry) => (
                <TimelineRow key={entry.id} label={formatRange(entry.start, entry.end, locale)}>
                  <h3 className="text-lg font-semibold text-app-heading">
                    {entry.company[locale]} · {entry.role[locale]}
                  </h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-app-muted">{entry.summary[locale]}</p>
                </TimelineRow>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="stack" className="scroll-mt-16 border-b border-app-border py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading index="03" title={m.home.stackHeading} />
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <MonoLabel>{group.label[locale]}</MonoLabel>
                  <ul className="mt-3 space-y-1.5 text-[15px] text-app-text">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="contact" className="scroll-mt-16 py-24 md:py-32">
        <Container>
          <Reveal className="flex flex-col items-start gap-6">
            <span className="font-mono text-[13px] text-app-accent">04 · {m.home.contactKicker}</span>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-app-heading md:text-[3.5rem]">
              {m.home.contactTitle}
            </h2>
            <p className="max-w-xl text-lg text-app-muted">{m.home.contactBody}</p>
            <a
              href={`mailto:${contact.email}`}
              className="break-all font-mono text-lg text-app-heading underline decoration-app-border-strong underline-offset-[6px] transition-colors hover:decoration-app-accent md:text-xl"
            >
              {contact.email}
            </a>
          </Reveal>
        </Container>
      </section>
    </main>
  );
};

export default Home;
