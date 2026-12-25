import React from 'react';
import { Github, BookOpen } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { NavAnchor } from './NavAnchor';

export const Footer: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="mt-auto border-t border-[var(--bs-subborder)] bg-[var(--bs-subcard-low)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[var(--bs-muted)]">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span className="hidden sm:inline">Jaipur, Rajasthan, India</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <NavAnchor page="ecosystem" onNavigate={onNavigate} className="hover:text-[var(--bs-ink)] hover:underline transition-colors">Ecosystem</NavAnchor>
          <NavAnchor page="products" onNavigate={onNavigate} className="hover:text-[var(--bs-ink)] hover:underline transition-colors">Products</NavAnchor>
          <a href="https://docs.bansify.com" target="_blank" rel="noreferrer" className="hover:text-[var(--bs-ink)] hover:underline inline-flex items-center gap-1 transition-colors"><BookOpen className="w-3.5 h-3.5" /> Docs</a>
          <a href="https://github.com/Bansify" target="_blank" rel="noreferrer" className="hover:text-[var(--bs-ink)] hover:underline inline-flex items-center gap-1 transition-colors"><Github className="w-3.5 h-3.5" /> GitHub</a>
          <NavAnchor page="company" onNavigate={onNavigate} className="hover:text-[var(--bs-ink)] hover:underline transition-colors">About</NavAnchor>
          <NavAnchor page="contact" onNavigate={onNavigate} className="hover:text-[var(--bs-ink)] hover:underline transition-colors">Contact</NavAnchor>
        </div>
      </div>
    </footer>
  );
};
