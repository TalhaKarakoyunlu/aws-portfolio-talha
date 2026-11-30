export type ProjectHighlight = {
  label: string;
  value: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

/** Drives the filter on the Projects page. Labels live in the locale files. */
export const PROJECT_CATEGORIES = ['web', 'mobile', 'ai', 'research'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectDetail = {
  title: string;
  slug: string;
  category: ProjectCategory;
  /** Year the work was finished; newest projects are listed first. */
  year?: number;
  summary: string;
  role?: string;
  timeline?: string;
  stack: string[];
  highlights: ProjectHighlight[];
  problem: string;
  approach: string[];
  outcome: string[];
  challenges: string[];
  gallery: ProjectGalleryItem[];
  links: ProjectLink[];
  featured?: boolean;
};
