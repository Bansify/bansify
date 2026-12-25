import React, { useMemo, useState } from 'react';
import { Globe, Smartphone, ShieldCheck } from 'lucide-react';
import { PUBLIC_APPS, downloadUrl } from '../data/apps';
import type { Platform } from '../data/apps';
import { AppRow } from '../components/AppRow';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Filter = 'all' | Platform;

const FILTERS: Array<{ id: Filter; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }> = [
  { id: 'all', label: 'All', icon: ShieldCheck },
  { id: 'web', label: 'Website', icon: Globe },
  { id: 'android', label: 'Android', icon: Smartphone },
];

export const EcosystemPage: React.FC<{ onNavigate?: (p: string) => void }> = () => {
  const [filter, setFilter] = useState<Filter>('all');

  const apps = useMemo(
    () => PUBLIC_APPS.filter((app) => (filter === 'all' ? true : app.platform === filter)),
    [filter],
  );

  const webCount = PUBLIC_APPS.filter((a) => a.platform === 'web').length;
  const androidCount = PUBLIC_APPS.filter((a) => a.platform === 'android').length;

  return (
    <div className="py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Ecosystem', path: '/ecosystem' }]} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-6 sm:p-7 text-center">
        <div className="relative z-10">
          <p className="text-[12.5px] font-semibold text-[var(--bs-brand-ink)]">Ecosystem</p>
          <h1 className="mt-1 text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)] [text-wrap:balance]">
            Every Bansify app, one list
          </h1>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed max-w-xl mx-auto">
            Web apps open in your browser. Android apps download the latest release directly. Everything
            signs in with the same Bansify Account.
          </p>

          <div className="mt-5 inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bs-subcard-low)] flex-wrap justify-center">
            {FILTERS.map((f) => {
              const Icon = f.icon;
              const active = filter === f.id;
              const count = f.id === 'all' ? PUBLIC_APPS.length : f.id === 'web' ? webCount : androidCount;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-semibold min-h-[40px] cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[var(--bs-brand)] text-white'
                      : 'text-[var(--bs-muted)] hover:text-[var(--bs-ink)] hover:bg-[var(--bs-subcard-high)]'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.85} />
                  <span>{f.label}</span>
                  <span className={`tabular-nums text-[12px] ${active ? 'text-white/80' : 'text-[var(--bs-outline)]'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Connected Material You Expressive list group */}
      <ul className="bs-group-list mt-5">
        {apps.map((app) => (
          <AppRow key={`${app.platform}-${app.id}`} app={app} />
        ))}
      </ul>

      <p className="mt-6 text-center text-[12.5px] text-[var(--bs-muted)]">
        {downloadUrl({ ...PUBLIC_APPS.find((a) => a.platform === 'android')! })
          ? 'Android builds are signed release APKs from each project’s latest GitHub release.'
          : ''}
      </p>

      <section className="mt-8 rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <h2 className="text-[18px] font-medium text-[var(--bs-ink)]">How the ecosystem works</h2>
        <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
          Bansify Accounts is the centre of it. Every other product asks Accounts for a scoped token
          using OAuth 2.0 with PKCE, which means an app can read what it needs without ever seeing your
          password. Sign in once and Mail, Drive, Pay, AI, Meet, Notes, GitPlus and the Browser all
          open on the same identity.
        </p>
        <p className="mt-2.5 text-[14px] text-[var(--bs-muted)] leading-relaxed">
          Web apps run at their own bansify.com subdomain, so nothing needs to be installed to try them.
          Android builds are signed release APKs published on each project’s GitHub release page, which
          is why the download link always points at the newest build rather than a mirror.
        </p>
      </section>

      <section className="mt-5">
        <h2 className="px-1 mb-3 text-[16px] font-medium text-[var(--bs-ink)]">Common questions</h2>
        <dl className="bs-group-list">
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Is one account enough for every app?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              Yes. Bansify Account is the only sign-in. Apps ask it for permission, so you are never
              asked to create a separate login per product.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Do the Android apps need Google Play?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              No. Each app is a signed APK you can download from its GitHub release page and install
              directly on the phone or TV.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Can I run any of this myself?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              The source for the web apps, the Android apps and the APIs is public at github.com/Bansify,
              so the stack can be self hosted.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};
