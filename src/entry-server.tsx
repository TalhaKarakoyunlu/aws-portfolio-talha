import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '@/App';
import ErrorBoundary from '@/components/ErrorBoundary';
import { LanguageProvider } from '@/context/LanguageContext';
import { getProjectImagePaths, validateProjects } from '@/data/projects';
import { getIndexableRoutes, getPageMeta, renderHeadTags, SITE_URL } from '@/lib/seo';
import { tr } from '@/locales/tr';

// Prerendering uses the site's default language (Turkish), matching what a first-time
// visitor without a stored preference sees.
const PRERENDER_LOCALE = 'tr' as const;

export const routes = getIndexableRoutes();
export const siteUrl = SITE_URL;
export const contentProblems = validateProjects();
export const projectImages = getProjectImagePaths();

export const render = (url: string) => {
  const html = renderToString(
    <StaticRouter location={url}>
      <LanguageProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </LanguageProvider>
    </StaticRouter>,
  );
  const head = renderHeadTags(getPageMeta(url, PRERENDER_LOCALE, tr), PRERENDER_LOCALE);
  return { html, head };
};
