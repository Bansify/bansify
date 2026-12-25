import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

type Crumb = { name: string; path?: string };

export const Breadcrumbs: React.FC<{ items: Crumb[]; onNavigate?: (path: string) => void }> = ({ items, onNavigate }) => {
  const full = items[0]?.name === 'Home' ? items : [{ name: 'Home', path: '/' }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[var(--bs-muted)]">
        {full.map((c, i) => {
          const isLast = i === full.length - 1;
          const isHome = c.name === 'Home';
          return (
            <li key={c.name + i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[var(--bs-outline)] shrink-0" />}
              {isLast || !c.path ? (
                <span className="font-medium text-[var(--bs-ink)] flex items-center gap-1" aria-current="page">
                  {isHome ? <Home className="w-3.5 h-3.5" /> : null}
                  {c.name}
                </span>
              ) : (
                <a
                  href={c.path}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    if (!onNavigate) return;
                    e.preventDefault();
                    onNavigate(c.path!);
                  }}
                  className="hover:text-[var(--bs-brand-ink)] hover:underline flex items-center gap-1 text-left transition-colors"
                >
                  {isHome ? <Home className="w-3.5 h-3.5" /> : null}
                  {c.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
