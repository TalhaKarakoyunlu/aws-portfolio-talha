import { motion, useReducedMotion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { interpolate } from '@/locales/interpolate';
import { getProjects, PROJECT_CATEGORIES, type ProjectCategory } from '@/data/projects';

const isCategory = (value: string | null): value is ProjectCategory =>
  PROJECT_CATEGORIES.includes(value as ProjectCategory);

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const { locale, messages: m } = useLanguage();
  const allProjects = getProjects(locale);
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const activeCategory = isCategory(rawCategory) ? rawCategory : null;
  const projects = activeCategory
    ? allProjects.filter((project) => project.category === activeCategory)
    : allProjects;
  const availableCategories = PROJECT_CATEGORIES.filter((category) =>
    allProjects.some((project) => project.category === category),
  );

  const selectCategory = (category: ProjectCategory | null) => {
    setSearchParams(category ? { category } : {}, { replace: true });
  };

  const chipClass = (active: boolean) =>
    `px-4 py-1.5 rounded-full border text-sm transition-colors ${
      active
        ? 'border-app-accent bg-app-accent/10 text-app-text'
        : 'border-app-border text-app-muted hover:text-app-text'
    }`;
  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6 },
  });

  return (
    <main id="top" className="min-h-screen px-4 pt-28 pb-24">
      <section className="max-w-6xl mx-auto">
        <motion.p {...fadeUp(0)} className="text-sm uppercase text-app-accent/80 tracking-widest">
          {m.projectsPage.kicker}
        </motion.p>
        <motion.h1 {...fadeUp(0.1)} className="text-4xl md:text-5xl font-semibold text-app-text mt-2">
          {m.projectsPage.title}
        </motion.h1>
        <motion.p {...fadeUp(0.2)} className="text-app-muted mt-4 max-w-2xl">
          {m.projectsPage.intro}
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto mt-8">
        <div role="group" aria-label={m.projectsPage.filterLabel} className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeCategory === null}
            onClick={() => selectCategory(null)}
            className={chipClass(activeCategory === null)}
          >
            {m.projectsPage.filterAll} <span className="text-app-muted">{allProjects.length}</span>
          </button>
          {availableCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => selectCategory(category)}
              className={chipClass(activeCategory === category)}
            >
              {m.projectCategories[category]}{' '}
              <span className="text-app-muted">
                {allProjects.filter((project) => project.category === category).length}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-8">
        {projects.length === 0 ? <p className="text-app-muted">{m.projectsPage.empty}</p> : null}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              {...fadeUp(0.1 + index * 0.05)}
              className="relative rounded-2xl border border-app-border bg-app-surface p-5 flex flex-col transition-transform duration-200 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 motion-reduce:transition-none focus-within:ring-2 focus-within:ring-app-accent/40"
            >
              <img
                src={project.gallery[0]?.src}
                alt={project.gallery[0]?.alt || `${project.title} preview`}
                className="w-full h-44 object-cover rounded-xl"
              />
              <p className="mt-4 text-xs font-mono text-app-muted">
                {[m.projectCategories[project.category], project.year].filter(Boolean).join(' · ')}
              </p>
              <div className="mt-1 flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-app-text">{project.title}</h2>
                {project.featured ? (
                  <span className="text-xs uppercase tracking-widest text-app-accent/80">
                    {m.projectsPage.featured}
                  </span>
                ) : null}
              </div>
              <p className="text-sm text-app-muted mt-2">{project.summary}</p>
              <div className="flex flex-wrap gap-2 text-xs text-app-text mt-4">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full border border-app-border bg-app-bg/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={interpolate(m.projectsPage.viewDetailsAria, { title: project.title })}
                  className="px-4 py-2 border border-app-accent text-app-accent rounded hover:bg-app-surface transition-colors after:absolute after:inset-0 after:content-[''] after:rounded-2xl focus:outline-none"
                >
                  {m.projectsPage.viewDetails}
                </Link>
                {project.links[0] ? (() => {
                  const link = project.links[0];
                  const isExternal = link.external ?? link.href.startsWith('http');
                  return (
                    <a
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="relative z-10 px-4 py-2 border border-app-accent text-app-accent rounded hover:bg-app-surface transition-colors"
                    >
                      {link.label}
                    </a>
                  );
                })() : null}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;
