import { ButtonLink, Container, MonoLabel } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';

const NotFound = () => {
  const { messages: m } = useLanguage();

  return (
    <main id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative flex min-h-[80vh] flex-col items-start justify-center pb-24 pt-36">
        <MonoLabel className="text-[13px] text-app-accent">404</MonoLabel>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-app-heading md:text-6xl">
          {m.meta.notFoundTitle}
        </h1>
        <p className="mt-6 text-lg text-app-muted">{m.meta.notFoundDescription}</p>
        <div className="mt-10">
          <ButtonLink to="/">{m.nav.home}</ButtonLink>
        </div>
      </Container>
    </main>
  );
};

export default NotFound;
