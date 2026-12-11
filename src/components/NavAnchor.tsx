import React from 'react';

/**
 * Real, crawlable links for in-site navigation.
 *
 * Every internal route used to be a `<button onClick>`, which Googlebot cannot
 * follow — that is why /ecosystem, /products, /docs, /company and /contact were
 * reported as "URL is unknown to Google". An anchor keeps SPA navigation (click
 * is intercepted) while giving crawlers an href and giving users a real URL to
 * open in a new tab.
 */
const HREF: Record<string, string> = {
  home: '/',
  ecosystem: '/ecosystem',
  products: '/products',
  solutions: '/solutions',
  docs: '/docs',
  company: '/company',
  contact: '/contact',
};

export const hrefForPage = (page: string): string => HREF[page] ?? `/${page}`;

export const NavAnchor: React.FC<{
  page: string;
  onNavigate: (page: string) => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  title?: string;
}> = ({ page, onNavigate, className, children, ariaLabel, title }) => (
  <a
    href={hrefForPage(page)}
    aria-label={ariaLabel}
    title={title}
    className={className}
    onClick={(e) => {
      // Let the browser handle new-tab / new-window clicks.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate(page);
    }}
  >
    {children}
  </a>
);
