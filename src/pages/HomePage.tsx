import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowUpRight, Download, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PUBLIC_APPS, appHref } from '../data/apps';
import { APP_DOCK } from '../data/dock';
import { SITE_NAV } from '../data/nav';
import type { AppEntry } from '../data/apps';
import { useGothwadSession } from '../hooks/useGothwadSession';
import { ACCOUNTS_WEB_ORIGIN } from '../config/brand';
import { openGothwadAccountMenu } from '../lib/accountMenuWidget';

type Filter = 'home' | 'all' | 'web' | 'android';

const SCALLOP_TONES = ['tone-blue', 'tone-purple', 'tone-mint', 'tone-peach', 'tone-cyan', 'tone-rose'];

function toneForApp(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i);
  return SCALLOP_TONES[sum % SCALLOP_TONES.length];
}

/** Expressive Material You spotlight cards using Bansify/accounts pastel container pairs. */
const HEROES = [
  {
    id: 'mail-pro',
    eyebrow: 'Limited offer',
    title: 'Bansify Mail, now on every device',
    body: 'One inbox, one account — web, Android and TV. Free for the first year.',
    cta: 'Open Mail',
    href: 'https://mail.bansify.com',
    surface: 'bg-[#d3e2fc] text-[#0d3d7a] dark:bg-[#1e273a] dark:text-[#d3e2fc]',
    ctaCls: 'bg-[#0d3d7a] text-white dark:bg-[#d3e2fc] dark:text-[#0d3d7a]',
    decor: '#0d3d7a',
  },
  {
    id: 'meet',
    eyebrow: 'New launch',
    title: 'Bansify Meet is live',
    body: 'HD calls, screen share and whiteboard — no install, no plugin.',
    cta: 'Start a meeting',
    href: 'https://meet.bansify.com',
    surface: 'bg-[#cdefd8] text-[#115c2d] dark:bg-[#182b22] dark:text-[#cdefd8]',
    ctaCls: 'bg-[#115c2d] text-white dark:bg-[#cdefd8] dark:text-[#115c2d]',
    decor: '#115c2d',
  },
  {
    id: 'store',
    eyebrow: 'Featured',
    title: 'Kiwi Store: verified APKs',
    body: 'Every build SHA-256 checked. Install the whole ecosystem in one place.',
    cta: 'Browse store',
    href: 'https://store.bansify.com',
    surface: 'bg-[#e8d5fc] text-[#4b1c80] dark:bg-[#271f36] dark:text-[#e8d5fc]',
    ctaCls: 'bg-[#4b1c80] text-white dark:bg-[#e8d5fc] dark:text-[#4b1c80]',
    decor: '#4b1c80',
  },
  {
    id: 'pay',
    eyebrow: 'Billing',
    title: 'Bansify Pay — one bill',
    body: 'Plans and add-ons across every product, on a single invoice.',
    cta: 'See plans',
    href: 'https://pay.bansify.com',
    surface: 'bg-[#f3ddc4] text-[#63380a] dark:bg-[#2e241b] dark:text-[#f3ddc4]',
    ctaCls: 'bg-[#63380a] text-white dark:bg-[#f3ddc4] dark:text-[#63380a]',
    decor: '#63380a',
  },
  {
    id: 'drive',
    eyebrow: 'Core',
    title: 'Bansify Drive',
    body: 'Files, folders and sharing, backed by your Bansify account.',
    cta: 'Open Drive',
    href: 'https://drive.bansify.com',
    surface: 'bg-[#cdeaf4] text-[#0c5166] dark:bg-[#172930] dark:text-[#cdeaf4]',
    ctaCls: 'bg-[#0c5166] text-white dark:bg-[#cdeaf4] dark:text-[#0c5166]',
    decor: '#0c5166',
  },
];

const AppLogo: React.FC<{ app: AppEntry; size?: number }> = ({ app, size = 44 }) => {
  const [failed, setFailed] = useState(false);
  const Icon = app.icon;
  const px = { width: size, height: size };
  const tone = toneForApp(app.id);

  if (app.logoSrc && !failed) {
    return (
      <span
        style={px}
        className="bs-scallop-mask bg-[var(--bs-subcard-high)] overflow-hidden flex items-center justify-center shrink-0"
      >
        <img
          src={app.logoSrc}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </span>
    );
  }

  return (
    <div style={px} className={`bs-scallop-badge ${tone}`}>
      <Icon className="w-[46%] h-[46%]" strokeWidth={1.85} />
    </div>
  );
};

const AppCard: React.FC<{ app: AppEntry }> = ({ app }) => {
  const href = appHref(app);
  const isAndroid = app.platform === 'android';

  return (
    <div className="group flex flex-col justify-between rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] p-4 sm:p-[18px] transition-colors duration-150">
      <div className="flex items-start gap-3.5">
        <AppLogo app={app} size={44} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[15.5px] font-medium text-[var(--bs-ink)] leading-snug truncate">
            {app.name}
          </h3>
          <p className="mt-1 text-[13px] text-[var(--bs-muted)] leading-relaxed line-clamp-2">
            {app.summary}
          </p>
        </div>
        {href && (
          <a
            href={href}
            title={isAndroid ? 'Download APK' : 'Open'}
            aria-label={isAndroid ? `Download ${app.name}` : `Open ${app.name}`}
            className="shrink-0 w-9 h-9 rounded-full bg-[var(--bs-subcard-high)] group-hover:bg-[var(--bs-brand)] text-[var(--bs-muted)] group-hover:text-white flex items-center justify-center transition-colors duration-150"
            target="_blank"
            rel="noopener noreferrer"
            {...(isAndroid ? { download: '' } : {})}
          >
            {isAndroid ? <Download className="w-4 h-4" strokeWidth={1.85} /> : <ArrowUpRight className="w-4 h-4" strokeWidth={1.85} />}
          </a>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--bs-subborder)] flex items-center gap-2 text-[12px] text-[var(--bs-muted)]">
        <span>{isAndroid ? 'Android' : 'Web'}</span>
        {app.badge && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[var(--bs-ink)]">{app.badge}</span>
          </>
        )}
        {href && (
          <a
            href={href}
            className="ml-auto text-[13px] font-semibold text-[var(--bs-brand-ink)] hover:underline whitespace-nowrap"
            target="_blank"
            rel="noopener noreferrer"
            {...(isAndroid ? { download: '' } : {})}
          >
            {isAndroid ? 'Download' : 'Open'}
          </a>
        )}
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; count: number; children: React.ReactNode }> = ({ title, count, children }) => (
  <section className="mt-7">
    <div className="flex items-center gap-2 mb-3 px-1">
      <h2 className="text-[16px] font-medium text-[var(--bs-ink)] tracking-[-0.01em]">{title}</h2>
      <span className="text-[13px] text-[var(--bs-muted)] tabular-nums">{count}</span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">{children}</div>
  </section>
);

export const HomePage: React.FC<{ onNavigate: (p: string) => void }> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<Filter>('home');
  const [q, setQ] = useState('');
  const searchRef = useRef<HTMLInputElement | null>(null);
  const session = useGothwadSession();

  const account = session.data?.user;
  const signedIn = session.authenticated;

  const openAccountCentre = () => {
    openGothwadAccountMenu(
      {
        user: session.data?.user ?? null,
        accounts: session.data?.accounts ?? [],
        activeId: session.data?.activeId ?? null,
        authuser: session.data?.authuser ?? 0,
      },
      { manageAccountHref: `${ACCOUNTS_WEB_ORIGIN}/account` },
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') searchRef.current?.blur();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PUBLIC_APPS.filter((app) => {
      if (filter !== 'home' && filter !== 'all' && app.platform !== filter) return false;
      if (!term) return true;
      return app.name.toLowerCase().includes(term) || app.summary.toLowerCase().includes(term);
    });
  }, [filter, q]);

  const webApps = filtered.filter((a) => a.platform === 'web');
  const androidApps = filtered.filter((a) => a.platform === 'android');
  const featured = PUBLIC_APPS.filter((a) => a.platform === 'web').slice(0, 3);
  const isSearching = q.trim().length > 0;

  return (
    <AppShell
      title={SITE_NAV.find((n) => n.id === filter)?.label ?? 'Home'}
      searchSlot={
        <div className="flex items-center gap-2.5 w-full">
          <Search className="w-[18px] h-[18px] text-[var(--bs-brand-ink)] shrink-0" strokeWidth={2} />
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search Bansify apps"
            aria-label="Search Bansify apps"
            className="flex-1 min-w-0 bg-transparent outline-none text-[14.5px] font-medium text-[var(--bs-ink)] placeholder:text-[var(--bs-muted)] placeholder:font-normal"
          />
          {isSearching ? (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label="Clear search"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-highest)] hover:text-[var(--bs-ink)] cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[8px] border border-[var(--bs-border)] text-[11.5px] text-[var(--bs-muted)] tabular-nums shrink-0">
              ⌘K
            </kbd>
          )}
        </div>
      }
      brandName="Bansify"
      brandLogoSrc="/assets/brand/logo.png"
      navItems={SITE_NAV}
      activeNav={filter}
      onNavSelect={(id) => {
        if (id === 'account') return openAccountCentre();
        if (id === 'products' || id === 'docs' || id === 'company' || id === 'contact') return onNavigate(id);
        if (id === 'featured') return setFilter('all');
        setFilter(id as Filter);
      }}
      panelFooter={
        <div className="text-[12px] text-[var(--bs-muted)] leading-relaxed">
          {signedIn && account ? (
            <>
              Signed in as{' '}
              <span className="font-semibold text-[var(--bs-ink)]">
                {account.name || account.username}
              </span>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={openAccountCentre}
                className="text-[var(--bs-brand-ink)] hover:underline font-semibold cursor-pointer"
              >
                Sign in with Bansify
              </button>{' '}
              to sync across apps
            </>
          )}
        </div>
      }
      dock={APP_DOCK}
      profileName={signedIn && account ? (account.name || account.username) : undefined}
      profileEmail={signedIn && account ? account.email : undefined}
      profileAvatar={(account?.avatarUrl || account?.avatar_url) as string | undefined}
      onProfileClick={openAccountCentre}
    >
      {/* Account-style expressive welcome header banner on Home */}
      {filter === 'home' && !isSearching && (
        <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative z-10 min-w-0">
            <p className="text-[12.5px] font-medium text-[var(--bs-brand-ink)]">
              India&apos;s sovereign software collective
            </p>
            <h1 className="mt-1 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] leading-tight text-[var(--bs-ink)] [text-wrap:balance]">
              {signedIn && account
                ? `Welcome back, ${account.firstName || account.name || account.username}`
                : 'Everything Bansify, one account'}
            </h1>
            <p className="mt-1.5 text-[14px] text-[var(--bs-muted)] max-w-[60ch]">
              One Bansify Account connects Mail, Drive, Meet, Store, AI, Browser and Android apps from Jaipur, Rajasthan.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="inline-flex items-center justify-center rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[13.5px] font-semibold px-5 py-2.5 min-h-[42px] cursor-pointer transition-colors whitespace-nowrap"
            >
              Browse {PUBLIC_APPS.length} apps
            </button>
            <button
              type="button"
              onClick={openAccountCentre}
              className="inline-flex items-center justify-center rounded-full bg-[var(--bs-subcard-high)] hover:bg-[var(--bs-subcard-highest)] text-[var(--bs-brand-ink)] text-[13.5px] font-semibold px-5 py-2.5 min-h-[42px] cursor-pointer transition-colors whitespace-nowrap"
            >
              {signedIn ? 'Manage account' : 'Sign in'}
            </button>
          </div>
        </div>
      )}

      {filter === 'home' && !isSearching && (
        <>
          {/* Expressive pastel spotlight carousel (no harsh gradients or neon glows) */}
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
            {HEROES.map((h) => (
              <a
                key={h.id}
                href={h.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ '--scallop-decor-color': h.decor } as React.CSSProperties}
                className={`bs-corner-scallop group relative shrink-0 snap-start rounded-[24px] ${h.surface} w-[280px] sm:w-[310px] p-5 flex flex-col justify-between min-h-[176px] transition-transform duration-150 hover:-translate-y-0.5`}
              >
                <div className="relative z-10">
                  <span className="text-[12px] font-semibold opacity-80">{h.eyebrow}</span>
                  <h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.015em] leading-snug line-clamp-2">
                    {h.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] opacity-85 leading-relaxed line-clamp-2">
                    {h.body}
                  </p>
                </div>
                <span
                  className={`relative z-10 mt-4 inline-flex items-center gap-1.5 w-fit rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${h.ctaCls} transition-opacity group-hover:opacity-90`}
                >
                  {h.cta}
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-2 px-1">
            <h2 className="text-[16px] font-medium text-[var(--bs-ink)] tracking-[-0.01em]">
              Featured products
            </h2>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="ml-auto text-[13px] font-semibold text-[var(--bs-brand-ink)] hover:underline cursor-pointer"
            >
              See all {PUBLIC_APPS.length}
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {PUBLIC_APPS.slice(0, 6).map((app) => (
              <AppCard key={`h-${app.id}`} app={app} />
            ))}
          </div>
        </>
      )}

      {(filter !== 'home' || isSearching) && (
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bs-subcard)]">
            {([
              { id: 'all' as const, label: 'All' },
              { id: 'web' as const, label: 'Website' },
              { id: 'android' as const, label: 'Android' },
            ]).map((f) => {
              const active = (isSearching && filter === 'home' ? 'all' : filter) === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                    active
                      ? 'bg-[var(--bs-brand)] text-white'
                      : 'text-[var(--bs-muted)] hover:text-[var(--bs-ink)] hover:bg-[var(--bs-subcard-high)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {filter !== 'home' && !isSearching && (
        <>
          <h2 className="mt-5 mb-3 px-1 text-[16px] font-medium text-[var(--bs-ink)] tracking-[-0.01em]">
            Featured
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featured.map((app) => (
              <a
                key={`f-${app.id}`}
                href={appHref(app)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] p-4 sm:p-5 transition-colors flex flex-col justify-between gap-3"
              >
                <AppLogo app={app} size={44} />
                <div>
                  <h3 className="text-[15.5px] font-medium text-[var(--bs-ink)]">{app.name}</h3>
                  <p className="mt-1 text-[13px] text-[var(--bs-muted)] line-clamp-2">{app.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </>
      )}

      {(filter !== 'home' || isSearching) && webApps.length > 0 && (
        <Section title="Website" count={webApps.length}>
          {webApps.map((app) => (
            <AppCard key={`w-${app.id}`} app={app} />
          ))}
        </Section>
      )}

      {(filter !== 'home' || isSearching) && androidApps.length > 0 && (
        <Section title="Android" count={androidApps.length}>
          {androidApps.map((app) => (
            <AppCard key={`a-${app.id}`} app={app} />
          ))}
        </Section>
      )}

      {(filter !== 'home' || isSearching) && filtered.length === 0 && (
        <div className="mt-10 rounded-[24px] bg-[var(--bs-subcard)] p-8 text-center">
          <p className="text-[15px] font-medium text-[var(--bs-ink)]">No apps match “{q}”</p>
          <p className="mt-1 text-[13.5px] text-[var(--bs-muted)]">Try searching for Mail, Drive, Browser, or AI.</p>
          <button
            type="button"
            onClick={() => setQ('')}
            className="mt-4 rounded-full bg-[var(--bs-subcard-high)] hover:bg-[var(--bs-subcard-highest)] px-5 py-2 text-[13.5px] font-semibold text-[var(--bs-brand-ink)] cursor-pointer transition-colors"
          >
            Clear search
          </button>
        </div>
      )}
    </AppShell>
  );
};
