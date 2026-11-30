import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import type { ProjectDetail } from '@/data/projects';
import { interpolate } from '@/locales/interpolate';

const ProjectCard = ({ project }: { project: ProjectDetail }) => {
  const { messages: m } = useLanguage();
  const cover = project.gallery[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-app-border bg-app-surface transition-colors hover:border-app-border-strong focus-within:border-app-accent">
      {cover ? (
        <div className="aspect-[16/10] overflow-hidden border-b border-app-border bg-app-bg">
          <img
            src={cover.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-xs text-app-subtle">
          {[m.projectCategories[project.category], project.year].filter(Boolean).join(' · ')}
          {project.featured ? <span className="ml-2 text-app-accent">· {m.projectsPage.featured}</span> : null}
        </p>
        <h3 className="text-xl font-semibold tracking-tight text-app-heading">
          <Link
            to={`/projects/${project.slug}`}
            aria-label={interpolate(m.home.viewProjectAria, { title: project.title })}
            className="after:absolute after:inset-0 after:content-[''] focus:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-app-muted">{project.summary}</p>
        <p className="mt-auto pt-2 font-mono text-xs leading-relaxed text-app-text/80">
          {project.stack.slice(0, 4).join(' · ')}
        </p>
      </div>
    </article>
  );
};

export default ProjectCard;
