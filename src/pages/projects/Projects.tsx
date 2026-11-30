import { useSearchParams } from 'react-router-dom';
import ProjectCard from '@/components/ProjectCard';
import { Container, MonoLabel, Reveal } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { getProjects, PROJECT_CATEGORIES, type ProjectCategory } from '@/data/projects';

const isCategory = (value: string | null): value is ProjectCategory =>
  PROJECT_CATEGORIES.includes(value as ProjectCategory);

const Projects = () => {
  const { locale, messages: m } = useLanguage();
  const allProjects = getProjects(locale);
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const activeCategory = isCategory(rawCategory) ? rawCategory : null;
  const projects = activeCategory
    ? allProjects.filter((project) => project.category === activeCategory)
    : allProjects;
  const countFor = (category: ProjectCategory) =>
    allProjects.filter((project) => project.category === category).length;
  const availableCategories = PROJECT_CATEGORIES.filter((category) => countFor(category) > 0);

  const selectCategory = (category: ProjectCategory | null) => {
    setSearchParams(category ? { category } : {}, { replace: true });
  };

  const chipClass = (active: boolean) =>
    `inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
      active
        ? 'border-app-accent bg-app-accent/10 text-app-heading'
        : 'border-app-border text-app-muted hover:border-app-border-strong hover:text-app-heading'
    }`;

  const chip = (category: ProjectCategory | null, label: string, count: number) => (
    <button
      key={category ?? 'all'}
      type="button"
      aria-pressed={activeCategory === category}
      onClick={() => selectCategory(category)}
      className={chipClass(activeCategory === category)}
    >
      {label}
      <span className="font-mono text-xs text-app-subtle">{count}</span>
    </button>
  );

  return (
    <main id="top" className="pb-24 pt-32 md:pt-40">
      <Container>
        <header className="max-w-3xl animate-fade-up motion-reduce:animate-none">
          <MonoLabel className="text-[13px] text-app-accent">{m.projectsPage.kicker}</MonoLabel>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-app-heading md:text-6xl">
            {m.projectsPage.title}
          </h1>
          <p className="mt-6 leading-relaxed text-app-muted">{m.projectsPage.intro}</p>
        </header>

        <div
          role="group"
          aria-label={m.projectsPage.filterLabel}
          className="mt-12 flex flex-wrap gap-2 border-b border-app-border pb-8"
        >
          {chip(null, m.projectsPage.filterAll, allProjects.length)}
          {availableCategories.map((category) => chip(category, m.projectCategories[category], countFor(category)))}
        </div>

        <Reveal className="mt-10">
          {projects.length === 0 ? <p className="text-app-muted">{m.projectsPage.empty}</p> : null}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </Container>
    </main>
  );
};

export default Projects;
