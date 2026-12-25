import React from 'react';
import { ArrowUpRight, Github, BookOpen, Mail } from 'lucide-react';

export const PortalBar: React.FC = () => {
  return (
    <div className="w-full border-b border-[var(--bs-subborder)] bg-[var(--bs-canvas)]/90 backdrop-blur-md sticky top-16 z-30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12.5px]">
          <span className="hidden sm:inline font-semibold text-[var(--bs-brand-ink)]">Official Portal</span>
          <span className="hidden md:inline text-[var(--bs-outline)]" aria-hidden="true">·</span>
          <span className="text-[var(--bs-muted)] hidden md:inline">
            One Account for Mail, Drive, Meet, Tube, GrixChat, Browser and more
          </span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="https://accounts.bansify.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[12.5px] font-semibold whitespace-nowrap transition-colors"
          >
            <span>Sign in</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.85} />
          </a>
          <a
            href="https://mail.bansify.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] text-[12.5px] font-semibold text-[var(--bs-ink)] whitespace-nowrap transition-colors"
          >
            <Mail className="w-3.5 h-3.5" strokeWidth={1.85} />
            <span className="hidden sm:inline">Open Mail</span>
            <span className="sm:hidden">Mail</span>
          </a>
          <a
            href="https://docs.bansify.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] text-[12.5px] font-semibold text-[var(--bs-ink)] whitespace-nowrap transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.85} /> Docs
          </a>
          <a
            href="https://github.com/Bansify"
            target="_blank"
            rel="noreferrer"
            aria-label="Bansify on GitHub"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] text-[var(--bs-ink)] transition-colors"
          >
            <Github className="w-3.5 h-3.5" strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </div>
  );
};
