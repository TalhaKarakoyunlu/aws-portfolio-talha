import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaGithub, FaLinkedin, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { Container } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';
import { contact } from '@/data/profile';
import type { Locale } from '@/locales/types';

type NavbarProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

const iconButton =
  'inline-flex h-10 w-10 items-center justify-center rounded-lg text-app-subtle transition-colors hover:bg-app-surface hover:text-app-heading';

const Navbar = ({ theme, onToggleTheme }: NavbarProps) => {
  const { locale, setLocale, messages: m } = useLanguage();
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const links = [
    { to: '/projects', label: m.nav.projects },
    { to: '/about', label: m.nav.about },
    { to: '/contact', label: m.nav.contact },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-app-heading ${isActive ? 'text-app-heading' : 'text-app-muted'}`;

  const localeButton = (value: Locale, label: string, aria: string) => (
    <button
      type="button"
      onClick={() => setLocale(value)}
      aria-pressed={locale === value}
      aria-label={aria}
      className={`h-8 rounded-md px-2 font-mono text-xs transition-colors ${
        locale === value ? 'bg-app-border text-app-heading' : 'text-app-subtle hover:text-app-heading'
      }`}
    >
      {label}
    </button>
  );

  const controls = (
    <>
      <div className="flex items-center rounded-lg border border-app-border p-0.5">
        {localeButton('tr', 'TR', m.nav.switchToTr)}
        {localeButton('en', 'EN', m.nav.switchToEn)}
      </div>
      <button type="button" onClick={onToggleTheme} aria-label={m.nav.toggleTheme} className={iconButton}>
        {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
      </button>
      <a href={contact.github} target="_blank" rel="noreferrer" aria-label={m.nav.github} className={iconButton}>
        <FaGithub aria-hidden="true" className="text-lg" />
      </a>
      <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label={m.nav.linkedin} className={iconButton}>
        <FaLinkedin aria-hidden="true" className="text-lg" />
      </a>
    </>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-app-border bg-app-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" className="font-mono text-[15px] font-medium tracking-tight text-app-heading">
          talha<span className="text-app-accent">.</span>karakoyunlu
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-1 md:flex">{controls}</div>

        <button
          type="button"
          className={`${iconButton} md:hidden`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? m.nav.closeMenu : m.nav.openMenu}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-app-border bg-app-bg md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={(state) => `${navLinkClass(state)} py-3 text-base`}>
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-app-border pt-4">{controls}</div>
          </Container>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
