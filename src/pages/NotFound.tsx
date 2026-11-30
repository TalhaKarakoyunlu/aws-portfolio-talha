import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';

const NotFound = () => {
  const { messages: m } = useLanguage();

  return (
    <main id="top" className="min-h-screen px-4 pt-28 pb-24">
      <section className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-sm text-app-accent mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-app-text mb-4">{m.meta.notFoundTitle}</h1>
        <p className="text-app-muted mb-8">{m.meta.notFoundDescription}</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 border border-app-accent text-app-accent rounded hover:bg-app-surface transition-colors"
        >
          {m.nav.home}
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
