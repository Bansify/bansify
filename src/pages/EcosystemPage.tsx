import React, { useMemo, useState } from 'react';
import { Globe, Smartphone, ShieldCheck } from 'lucide-react';
import { PUBLIC_APPS, downloadUrl } from '../data/apps';
import type { Platform } from '../data/apps';
import { AppRow } from '../components/AppRow';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Filter = 'all' | Platform;

const FILTERS: Array<{ id: Filter; label: string; icon: React.ComponentType<{ className?: string }> }> = [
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
    <div className="max-w-[880px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <Breadcrumbs items={[{ name: 'Ecosystem', path: '/ecosystem' }]} />

      <div className="space-y-2 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0494f4]/10 border border-[#0494f4]/20 text-[#0494f4] text-xs font-bold uppercase tracking-wider">
          Ecosystem
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
          Every Bansify app, one list
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto">
          Web apps open in your browser. Android apps download the latest release directly. Everything
          signs in with the same Bansify Account.
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
        {FILTERS.map((f) => {
          const Icon = f.icon;
          const active = filter === f.id;
          const count = f.id === 'all' ? PUBLIC_APPS.length : f.id === 'web' ? webCount : androidCount;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold border transition ${
                active
                  ? 'bg-[#0494f4] text-white border-[#0494f4]'
                  : 'bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-[#0494f4]/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              {f.label}
              <span className={active ? 'text-white/70' : 'text-zinc-400'}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 space-y-3">
        {apps.map((app) => (
          <AppRow key={`${app.platform}-${app.id}`} app={app} />
        ))}
      </ul>

      <p className="mt-8 text-center text-xs text-zinc-500 dark:text-zinc-500">
        {downloadUrl({ ...PUBLIC_APPS.find((a) => a.platform === 'android')! }) ? 'Android builds are signed release APKs from each project’s latest GitHub release.' : ''}
      </p>

      <section className="mt-10 max-w-2xl mx-auto text-left">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">How the ecosystem works</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Bansify Accounts is the centre of it. Every other product asks Accounts for a scoped token
          using OAuth 2.0 with PKCE, which means an app can read what it needs without ever seeing your
          password. Sign in once and Mail, Drive, Pay, AI, Meet, Notes, GitPlus and the Browser all
          open on the same identity.
        </p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Web apps run at their own bansify.com subdomain, so nothing needs to be installed to try them.
          Android builds are signed release APKs published on each project’s GitHub release page, which
          is why the download link always points at the newest build rather than a mirror.
        </p>
      </section>

      <section className="mt-8 max-w-2xl mx-auto text-left">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Common questions</h2>
        <dl className="mt-3 space-y-4">
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">Is one account enough for every app?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Yes. Bansify Account is the only sign-in. Apps ask it for permission, so you are never
              asked to create a separate login per product.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">Do the Android apps need Google Play?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              No. Each app is a signed APK you can download from its GitHub release page and install
              directly on the phone or TV.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">Can I run any of this myself?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              The source for the web apps, the Android apps and the APIs is public at github.com/Bansify,
              so the stack can be self hosted.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};
