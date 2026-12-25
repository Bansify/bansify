import React from 'react';
import { BookOpen, ArrowRight, Rocket, KeyRound, Mail, Code2, Layers, Globe } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

const DOCS = [
  { title: 'Quickstart', desc: 'Run your first Bansify app', href: 'https://docs.bansify.com/docs/quickstart', icon: Rocket, tone: 'tone-blue' },
  { title: 'Accounts OAuth', desc: 'PKCE flow + user info', href: 'https://docs.bansify.com/docs/oauth', icon: KeyRound, tone: 'tone-purple' },
  { title: 'Mail setup', desc: 'Deploy inbox on Cloudflare', href: 'https://docs.bansify.com/docs/mail-setup', icon: Mail, tone: 'tone-mint' },
  { title: 'API reference', desc: 'Accounts + Mail REST', href: 'https://docs.bansify.com/docs/api', icon: Code2, tone: 'tone-peach' },
  { title: 'Ecosystem', desc: 'How apps connect', href: 'https://docs.bansify.com/docs/architecture', icon: Layers, tone: 'tone-cyan' },
  { title: 'Browser', desc: 'Android TV & mobile', href: 'https://docs.bansify.com/docs/browser', icon: Globe, tone: 'tone-rose' },
];

const STEPS = [
  'Read the quickstart to run a Bansify app locally.',
  'Register your app against Bansify Accounts with the PKCE flow.',
  'Deploy your Worker and point the front end at it.',
];

export const DocsPage: React.FC = () => {
  return (
    <div className="py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Docs', path: '/docs' }]} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <div className="relative z-10 flex items-start gap-4 max-w-2xl">
          <div className="bs-scallop-badge tone-blue w-12 h-12 mt-0.5">
            <BookOpen className="w-[22px] h-[22px]" strokeWidth={1.85} />
          </div>
          <div>
            <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
              Docs
            </h1>
            <p className="mt-1 text-[14.5px] text-[var(--bs-muted)]">
              Source-based docs for Bansify ecosystem.
            </p>
            <p className="mt-3 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              These pages point at the documentation that ships with the source. Every Bansify product is
              built from the same three pieces: a Bansify Accounts OAuth 2.0 + PKCE sign-in, a Cloudflare
              Worker API, and a static front end on Cloudflare Pages. Start with Accounts, then pick the
              product you want to run.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-6">
        <h2 className="px-1 mb-3 text-[16px] font-medium text-[var(--bs-ink)]">Getting started</h2>
        <ol className="bs-group-list">
          {STEPS.map((step, i) => (
            <li key={step} className="bs-group-row px-5 py-3.5 flex items-center gap-3.5">
              <span className="w-7 h-7 rounded-full bg-[var(--bs-brand-soft)] text-[var(--bs-brand-ink)] text-[13px] font-semibold tabular-nums flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="text-[14px] text-[var(--bs-ink)]">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6">
        <h2 className="px-1 mb-3 text-[16px] font-medium text-[var(--bs-ink)]">Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DOCS.map((d) => {
            const Icon = d.icon;
            return (
              <a
                key={d.title}
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] p-4 sm:p-5 flex items-center gap-4 transition-colors"
              >
                <div className={`bs-scallop-badge ${d.tone} w-11 h-11`}>
                  <Icon className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[15.5px] font-medium text-[var(--bs-ink)]">{d.title}</div>
                  <div className="text-[13px] text-[var(--bs-muted)] mt-0.5">{d.desc}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--bs-muted)] group-hover:text-[var(--bs-brand-ink)] group-hover:translate-x-0.5 transition-all shrink-0" strokeWidth={1.85} />
              </a>
            );
          })}
        </div>
      </section>

      <div className="mt-7 text-center">
        <a
          href="https://docs.bansify.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[14px] font-semibold transition-colors"
        >
          Open full docs <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
};
