import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import RouteMeta from '@/components/RouteMeta';
import Footer from '@/layouts/Footer';
import Navbar from '@/layouts/Navbar';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import ProjectDetail from '@/pages/projects/ProjectDetail';
import Projects from '@/pages/projects/Projects';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'theme';

const THEME_COLORS: Record<ThemeMode, string> = { dark: '#0a0c10', light: '#f7f8fa' };

// Dark is the site's signature look, so it is the default until a visitor picks light.
const getPreferredTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'dark';
  }
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(hash.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash, pathname]);

  return null;
};

function App() {
  const { messages } = useLanguage();
  const [theme, setTheme] = useState<ThemeMode>(() => getPreferredTheme());

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }

    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-app-bg text-app-text">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-app-surface focus:px-4 focus:py-2 focus:text-app-heading"
      >
        {messages.skipToContent}
      </a>
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <ScrollToHash />
      <RouteMeta />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;