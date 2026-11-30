import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export const Container = ({ className = '', children }: { className?: string; children: ReactNode }) => (
  <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>
);

/** Fades its content in once it scrolls into view. Visible without JS via <noscript> in index.html. */
export const Reveal = ({ className = '', children }: { className?: string; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
};

export const MonoLabel = ({ className = '', children }: { className?: string; children: ReactNode }) => (
  <span className={`font-mono text-xs tracking-wide text-app-subtle ${className}`}>{children}</span>
);

/** Numbered section heading: "01  Selected work". */
export const SectionHeading = ({
  index,
  title,
  action,
  as: Tag = 'h2',
}: {
  index?: string;
  title: string;
  action?: ReactNode;
  as?: 'h1' | 'h2';
}) => (
  <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
    <Tag className="text-3xl font-semibold tracking-tight text-app-heading md:text-[2rem]">
      {index ? (
        <span aria-hidden="true" className="mr-4 align-middle font-mono text-sm font-normal text-app-accent">
          {index}
        </span>
      ) : null}
      {title}
    </Tag>
    {action}
  </div>
);

const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium transition-colors';
const buttonVariants = {
  primary: `${buttonBase} bg-app-accent font-semibold text-app-on-accent hover:bg-app-accent/90`,
  secondary: `${buttonBase} border border-app-border-strong text-app-text hover:border-app-subtle hover:bg-app-surface`,
};

type ButtonVariant = keyof typeof buttonVariants;

export const ButtonLink = ({
  to,
  variant = 'primary',
  className = '',
  ...rest
}: { to: string; variant?: ButtonVariant } & Omit<ComponentPropsWithoutRef<typeof Link>, 'to'>) => (
  <Link to={to} className={`${buttonVariants[variant]} ${className}`} {...rest} />
);

export const ButtonAnchor = ({
  variant = 'primary',
  className = '',
  ...rest
}: { variant?: ButtonVariant } & ComponentPropsWithoutRef<'a'>) => (
  <a className={`${buttonVariants[variant]} ${className}`} {...rest} />
);

export const TextLink = ({ className = '', ...rest }: ComponentPropsWithoutRef<typeof Link>) => (
  <Link
    className={`font-mono text-sm text-app-muted underline decoration-app-border-strong underline-offset-[6px] transition-colors hover:text-app-heading hover:decoration-app-accent ${className}`}
    {...rest}
  />
);

/** A row on the hairline timeline used for experience and case-study sections. */
export const TimelineRow = ({ label, children }: { label: ReactNode; children: ReactNode }) => (
  <div className="grid gap-2 border-b border-app-border py-7 md:grid-cols-12 md:gap-6">
    <div className="font-mono text-[13px] text-app-subtle md:col-span-3 md:pt-1">{label}</div>
    <div className="md:col-span-9">{children}</div>
  </div>
);
