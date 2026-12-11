import React from 'react';
import { Github, BookOpen } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { NavAnchor } from './NavAnchor';

export const Footer: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="mt-auto border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Jaipur, Rajasthan, India</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <NavAnchor page="ecosystem" onNavigate={onNavigate} className="hover:underline">Ecosystem</NavAnchor>
          <NavAnchor page="products" onNavigate={onNavigate} className="hover:underline">Products</NavAnchor>
          <a href="https://docs.bansify.com" target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1"><BookOpen className="w-3 h-3" /> Docs</a>
          <a href="https://github.com/Bansify" target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1"><Github className="w-3 h-3" /> GitHub</a>
          <NavAnchor page="company" onNavigate={onNavigate} className="hover:underline">About</NavAnchor>
          <NavAnchor page="contact" onNavigate={onNavigate} className="hover:underline">Contact</NavAnchor>
        </div>
      </div>
    </footer>
  );
};
