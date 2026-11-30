import { Container } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { contact } from '@/data/profile';
import { getResumePath } from '@/data/resume';

const Footer = () => {
  const { locale, messages: m } = useLanguage();
  const linkClass = 'transition-colors hover:text-app-heading';

  return (
    <footer className="border-t border-app-border">
      <Container className="flex flex-col gap-6 py-10 text-sm text-app-subtle md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} Talha Bahadır Karakoyunlu · {m.footer.builtWith}
        </p>
        <div className="flex flex-wrap gap-6">
          <a href={`mailto:${contact.email}`} className={linkClass}>
            {m.footer.email}
          </a>
          <a href={getResumePath(locale)} download className={linkClass}>
            {m.footer.resume}
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className={linkClass}>
            {m.footer.github}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
            {m.footer.linkedin}
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
