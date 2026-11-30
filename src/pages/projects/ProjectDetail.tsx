import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaTimes } from 'react-icons/fa';
import { ButtonAnchor, ButtonLink, Container, MonoLabel, Reveal, SectionHeading, TimelineRow } from '@/components/ui';
import { isExternal } from '@/lib/links';
import { useLanguage } from '@/context/LanguageContext';
import { getProjectBySlug, getProjects, type ProjectGalleryItem } from '@/data/projects';
import { interpolate } from '@/locales/interpolate';

const ProjectDetail = () => {
  const { slug } = useParams();
  const { locale, messages: m } = useLanguage();
  const [active, setActive] = useState<ProjectGalleryItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const project = getProjectBySlug(slug ?? '', locale);

  useEffect(() => {
    if (!active) {
      previouslyFocusedRef.current?.focus();
      previouslyFocusedRef.current = null;
      return;
    }
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  if (!project) {
    return (
      <main id="top" className="pb-24 pt-40">
        <Container className="max-w-3xl text-center">
          <MonoLabel className="text-[13px] text-app-accent">404</MonoLabel>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-app-heading">{m.projectDetail.notFoundTitle}</h1>
          <p className="mt-4 text-app-muted">{m.projectDetail.notFoundBody}</p>
          <div className="mt-8">
            <ButtonLink to="/projects">{m.projectDetail.backToProjects}</ButtonLink>
          </div>
        </Container>
      </main>
    );
  }

  const all = getProjects(locale);
  const position = all.findIndex((item) => item.slug === project.slug);
  const next = all[(position + 1) % all.length];
  const meta = [m.projectCategories[project.category], project.year].filter(Boolean).join(' · ');

  const sections = [
    { title: m.projectDetail.problem, body: [project.problem] },
    { title: m.projectDetail.approach, body: project.approach },
    { title: m.projectDetail.outcome, body: project.outcome },
    { title: m.projectDetail.challenges, body: project.challenges },
  ];

  return (
    <main id="top" className="pb-24 pt-28 md:pt-32">
      <Container>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-[13px] text-app-subtle transition-colors hover:text-app-heading"
        >
          <FaArrowLeft aria-hidden="true" className="text-[10px]" />
          {m.projectDetail.allProjects}
        </Link>

        <header className="mt-10 grid gap-10 border-b border-app-border pb-12 lg:grid-cols-12">
          <div className="animate-fade-up motion-reduce:animate-none lg:col-span-8">
            <MonoLabel className="text-[13px]">
              {meta}
              {project.featured ? <span className="text-app-accent"> · {m.projectDetail.featuredCaseStudy}</span> : null}
            </MonoLabel>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-app-heading md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-app-muted">{project.summary}</p>
            {project.links.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link, index) => {
                  const external = isExternal(link.href, link.external);
                  return (
                    <ButtonAnchor
                      key={link.href}
                      variant={index === 0 ? 'primary' : 'secondary'}
                      href={link.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                    >
                      {link.label}
                    </ButtonAnchor>
                  );
                })}
              </div>
            ) : null}
          </div>

          <dl className="self-end text-sm lg:col-span-4">
            {project.role ? (
              <div className="border-t border-app-border py-4">
                <dt className="font-mono text-xs text-app-subtle">{m.projectDetail.role}</dt>
                <dd className="mt-1 text-app-heading">{project.role}</dd>
              </div>
            ) : null}
            {project.timeline ? (
              <div className="border-t border-app-border py-4">
                <dt className="font-mono text-xs text-app-subtle">{m.projectDetail.timeline}</dt>
                <dd className="mt-1 text-app-heading">{project.timeline}</dd>
              </div>
            ) : null}
            <div className="border-t border-app-border py-4">
              <dt className="font-mono text-xs text-app-subtle">{m.projectDetail.stack}</dt>
              <dd className="mt-1 leading-relaxed text-app-heading">{project.stack.join(' · ')}</dd>
            </div>
          </dl>
        </header>

        <dl className="grid grid-cols-2 border-l border-app-border lg:grid-cols-4">
          {project.highlights.map((highlight) => (
            <div key={highlight.label} className="border-b border-r border-app-border px-5 py-6">
              <dt className="font-mono text-xs text-app-subtle">{highlight.label}</dt>
              <dd className="mt-2 text-lg font-semibold tracking-tight text-app-heading md:text-xl">{highlight.value}</dd>
            </div>
          ))}
        </dl>

        <Reveal className="mt-16">
          <div className="border-t border-app-border">
            {sections.map((section) => (
              <TimelineRow key={section.title} label={section.title}>
                {section.body.length === 1 ? (
                  <p className="max-w-3xl leading-relaxed text-app-text">{section.body[0]}</p>
                ) : (
                  <ul className="max-w-3xl space-y-3">
                    {section.body.map((item) => (
                      <li key={item} className="relative pl-5 leading-relaxed text-app-text">
                        <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-app-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </TimelineRow>
            ))}
          </div>
        </Reveal>

        {project.gallery.length > 0 ? (
          <Reveal className="mt-20">
            <SectionHeading title={m.projectDetail.gallery} />
            <div className="grid gap-6 md:grid-cols-2">
              {project.gallery.map((item) => (
                <figure key={item.src}>
                  <button
                    type="button"
                    onClick={() => setActive(item)}
                    aria-label={interpolate(m.projectDetail.openImageAria, { alt: item.alt })}
                    className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-app-border bg-app-surface"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                  <figcaption className="mt-3 text-sm text-app-muted">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        ) : null}

        {next && next.slug !== project.slug ? (
          <Link
            to={`/projects/${next.slug}`}
            className="group mt-24 flex items-center justify-between gap-6 border-y border-app-border py-8 transition-colors hover:border-app-border-strong"
          >
            <span>
              <MonoLabel>{m.projectDetail.nextProject}</MonoLabel>
              <span className="mt-2 block text-2xl font-semibold tracking-tight text-app-heading md:text-3xl">
                {next.title}
              </span>
            </span>
            <FaArrowRight
              aria-hidden="true"
              className="shrink-0 text-app-subtle transition-transform group-hover:translate-x-1 group-hover:text-app-accent motion-reduce:transition-none"
            />
          </Link>
        ) : null}
      </Container>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={m.projectDetail.lightboxAria}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Tab') {
              e.preventDefault();
              closeButtonRef.current?.focus();
            }
          }}
          className="fixed inset-0 z-[60] flex animate-fade-up flex-col items-center justify-center bg-black/85 p-4 motion-reduce:animate-none"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActive(null)}
            aria-label={m.projectDetail.closeLightbox}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <FaTimes aria-hidden="true" />
          </button>
          <img src={active.src} alt={active.alt} className="h-auto max-h-[80vh] w-auto max-w-5xl rounded-lg object-contain" />
          <p className="mt-4 max-w-2xl text-center text-sm text-white/75">{active.caption}</p>
        </div>
      ) : null}
    </main>
  );
};

export default ProjectDetail;
