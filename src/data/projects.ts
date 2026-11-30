import type { Locale } from '@/locales/types';
import type {
  ProjectCategory,
  ProjectDetail,
  ProjectGalleryItem,
  ProjectHighlight,
  ProjectLink,
} from '@/data/projectTypes';
import { PROJECT_CATEGORIES } from '@/data/projectTypes';
import { projectsEn } from '@/data/projects.en';
import { projectsTr } from '@/data/projects.tr';

// Narratives: `projects.en.ts` (English) and `projects.tr.ts` (Turkish). Slugs, categories,
// years and links must match in both; `validateProjects()` enforces this at build time.
// The "Musing" app uses slug `music-app` on purpose; the display title remains "Musing".

export type { ProjectCategory, ProjectDetail, ProjectGalleryItem, ProjectHighlight, ProjectLink };
export { PROJECT_CATEGORIES };

const byNewest = (a: ProjectDetail, b: ProjectDetail) => (b.year ?? 0) - (a.year ?? 0);

const sorted: Record<Locale, ProjectDetail[]> = {
  en: [...projectsEn].sort(byNewest),
  tr: [...projectsTr].sort(byNewest),
};

/** All projects, newest first. */
export const getProjects = (locale: Locale): ProjectDetail[] => sorted[locale];

export const getProjectBySlug = (slug: string, locale: Locale) =>
  getProjects(locale).find((project) => project.slug === slug);

export const getFeaturedProject = (locale: Locale) =>
  getProjects(locale).find((project) => project.featured);

/** Returns a list of problems; empty when the TR and EN project files agree. */
export const validateProjects = (): string[] => {
  const problems: string[] = [];
  const tr = new Map(projectsTr.map((project) => [project.slug, project]));

  if (projectsEn.length !== projectsTr.length) {
    problems.push(`EN has ${projectsEn.length} projects, TR has ${projectsTr.length}`);
  }
  if (projectsEn.filter((project) => project.featured).length > 1) {
    problems.push('More than one project is marked featured');
  }

  for (const en of projectsEn) {
    const other = tr.get(en.slug);
    if (!other) {
      problems.push(`"${en.slug}" is missing from projects.tr.ts`);
      continue;
    }
    for (const key of ['category', 'year', 'featured'] as const) {
      if (en[key] !== other[key]) problems.push(`"${en.slug}": ${key} differs between EN and TR`);
    }
    const enImages = en.gallery.map((item) => item.src).join();
    if (enImages !== other.gallery.map((item) => item.src).join()) {
      problems.push(`"${en.slug}": gallery images differ between EN and TR`);
    }
    if (en.links.map((link) => link.href).join() !== other.links.map((link) => link.href).join()) {
      problems.push(`"${en.slug}": links differ between EN and TR`);
    }
  }
  return problems;
};

/** Every image a project references, for the build-time existence check. */
export const getProjectImagePaths = (): string[] => [
  ...new Set(projectsEn.flatMap((project) => project.gallery.map((item) => item.src))),
];
