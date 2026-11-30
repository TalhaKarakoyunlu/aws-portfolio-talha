import { ButtonAnchor, Container, MonoLabel } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { contact } from '@/data/profile';
import { getResumePath } from '@/data/resume';

const Contact = () => {
  const { locale, messages: m } = useLanguage();

  return (
    <main id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative flex min-h-[80vh] flex-col justify-center pb-24 pt-36">
        <div className="animate-fade-up motion-reduce:animate-none">
          <MonoLabel className="text-[13px] text-app-accent">{m.contact.kicker}</MonoLabel>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-app-heading md:text-7xl">
            {m.contact.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-app-muted">
            {m.contact.introBefore}
            <span className="text-app-heading">{contact.email}</span>
            {m.contact.introAfter}
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-10 inline-block break-all font-mono text-xl text-app-heading underline decoration-app-border-strong underline-offset-8 transition-colors hover:decoration-app-accent md:text-2xl"
          >
            {contact.email}
          </a>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonAnchor href={`mailto:${contact.email}`}>{m.contact.emailMe}</ButtonAnchor>
            <ButtonAnchor variant="secondary" href={getResumePath(locale)} download>
              {m.contact.downloadResume}
            </ButtonAnchor>
            <ButtonAnchor variant="secondary" href={contact.github} target="_blank" rel="noreferrer">
              {m.contact.github}
            </ButtonAnchor>
            <ButtonAnchor variant="secondary" href={contact.linkedin} target="_blank" rel="noreferrer">
              {m.contact.linkedin}
            </ButtonAnchor>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default Contact;
