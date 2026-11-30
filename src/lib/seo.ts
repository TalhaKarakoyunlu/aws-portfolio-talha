import type { MessageDict } from '@/locales/en';
import type { Locale } from '@/locales/types';
import { getProjectBySlug, getProjects } from '@/data/projects';

export const SITE_URL = 'https://portfolio.talhakarakoyunlu.com';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export type PageMeta = {
  title: string;
  description: string;
  canonical: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
};

const STATIC_ROUTES = ['/', '/about', '/projects', '/contact'] as const;

/** Every indexable route, used by the prerender step and the sitemap. */
export const getIndexableRoutes = (): string[] => [
  ...STATIC_ROUTES,
  ...getProjects('en').map((project) => `/projects/${project.slug}`),
];

const clip = (text: string, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const withSiteName = (page: string, m: MessageDict) => `${page} | ${m.meta.siteName}`;

const personJsonLd = (m: MessageDict) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: m.meta.siteName,
  jobTitle: 'Full-Stack Software Engineer',
  url: SITE_URL,
  sameAs: ['https://github.com/TalhaKarakoyunlu', 'https://www.linkedin.com/in/talhakarakoyunlu'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Abdullah Gül University' },
});

export const getPageMeta = (pathname: string, locale: Locale, m: MessageDict): PageMeta => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;

  switch (path) {
    case '/':
      return { title: m.meta.title, description: m.meta.description, canonical, jsonLd: personJsonLd(m) };
    case '/about':
      return { title: withSiteName(m.meta.aboutTitle, m), description: m.meta.aboutDescription, canonical };
    case '/projects':
      return { title: withSiteName(m.meta.projectsTitle, m), description: m.meta.projectsDescription, canonical };
    case '/contact':
      return { title: withSiteName(m.meta.contactTitle, m), description: m.meta.contactDescription, canonical };
    default:
      break;
  }

  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  const project = projectMatch ? getProjectBySlug(projectMatch[1], locale) : undefined;
  if (project) {
    return { title: withSiteName(project.title, m), description: clip(project.summary), canonical };
  }

  return {
    title: withSiteName(m.meta.notFoundTitle, m),
    description: m.meta.notFoundDescription,
    canonical,
    noindex: true,
  };
};

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Serialises page meta into <head> markup for the prerendered HTML. */
export const renderHeadTags = (meta: PageMeta, locale: Locale): string => {
  const ogLocale = locale === 'tr' ? 'tr_TR' : 'en_US';
  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${meta.canonical}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="Talha Bahadır Karakoyunlu" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];
  if (meta.jsonLd) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`,
    );
  }
  return tags.join('\n    ');
};
