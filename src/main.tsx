import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';
import ErrorBoundary from '@/components/ErrorBoundary';
import { LanguageProvider } from '@/context/LanguageContext';
import '@/fonts.css';
import '@/index.css';

// The production HTML is prerendered (see scripts/prerender.mjs) so crawlers and link
// previews get real content. The client still mounts a fresh root rather than hydrating:
// language and theme come from localStorage and may differ from the prerendered defaults.
// React swaps the static markup out on its first commit, so there is no blank frame.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
