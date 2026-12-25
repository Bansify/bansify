import React, { useRef } from 'react';
import { Logo } from './Logo';
import { useGothwadSession } from '../hooks/useGothwadSession';
import { openGothwadAccountMenu, avatarColorFor, initialsFromAccount } from '../lib/accountMenuWidget';
import { ACCOUNTS_WEB_ORIGIN, ACCOUNTS_API_ORIGIN, buildSignInUrl, buildAccountSlotPath } from '../config/brand';
import { signOutGothwadSlot, switchGothwadAccountSlot } from '../lib/gothwadSso';
import { useTheme as useThemeCtx } from '../context/ThemeContext';
import { NavAnchor } from './NavAnchor';

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const isHome = activePage === 'home';
  const { data, loading, authuser, authenticated } = useGothwadSession();
  const { isDark } = useThemeCtx();
  const avatarBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleAvatarClick = () => {
    if (!avatarBtnRef.current || !data?.user) return;
    const effectiveUser = data.user;
    const effectiveAccounts = data.accounts.length ? data.accounts : [{
      id: data.activeId || 'a',
      authuser,
      username: effectiveUser.username || '',
      name: effectiveUser.name || effectiveUser.username || 'Account',
      firstName: effectiveUser.firstName,
      lastName: effectiveUser.lastName,
      email: effectiveUser.email,
      avatarUrl: effectiveUser.avatarUrl,
      avatar_url: effectiveUser.avatar_url,
    } as any];

    openGothwadAccountMenu(
      { user: effectiveUser as any, accounts: effectiveAccounts as any, activeId: data.activeId || effectiveAccounts[0]?.id || 'a', authuser },
      {
        theme: (isDark ? 'dark' : 'light') as any,
        anchorEl: avatarBtnRef.current,
        nextUrl: window.location.href,
        manageAccountHref: `${ACCOUNTS_WEB_ORIGIN}/u/${authuser}/me`,
        accountsWebOrigin: ACCOUNTS_WEB_ORIGIN,
        accountsApiOrigin: `${ACCOUNTS_API_ORIGIN}/api`,
        appDomain: 'bansify.com',
        accountHref: (acct: any) => buildAccountSlotPath(acct.authuser ?? 0),
        onSwitchAccount: async (target: any) => {
          const res = await switchGothwadAccountSlot(target.id, target.authuser ?? 0);
          if (res.ok) {
            const path = buildAccountSlotPath(target.authuser ?? 0);
            // preserve SPA route after the slot prefix
            const current = window.location.pathname.replace(/^\/u\/[0-5]/, '') || '/';
            window.location.href = `${path}${current.replace(/^\//, '') ? current.slice(1) ? `/${current.replace(/^\//,'')}` : '/' : '/'}`.replace('//','/');
            // fallback reload
            setTimeout(() => window.location.reload(), 300);
          } else {
            window.location.href = buildAccountSlotPath(target.authuser ?? 0);
          }
        },
        onSignOutAccount: async (slotId: string) => {
          await signOutGothwadSlot(slotId, authuser);
          window.location.reload();
        },
        onSignOutAll: async () => {
          await signOutGothwadSlot(undefined, authuser);
          window.location.reload();
        },
      }
    );
  };

  const signInHref = buildSignInUrl(typeof window !== 'undefined' ? window.location.href : 'https://bansify.com');

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[var(--bs-canvas)]/90 backdrop-blur-md border-b border-[var(--bs-subborder)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {!isHome && (
            <NavAnchor page="home" onNavigate={onNavigate} className="flex items-center gap-2 whitespace-nowrap shrink-0" ariaLabel="Bansify home">
              <Logo size="sm" imageSrc="/assets/brand/logo.png" />
            </NavAnchor>
          )}
          <nav className="hidden sm:flex items-center gap-4 text-[13.5px] font-medium text-[var(--bs-muted)]">
            <NavAnchor page="company" onNavigate={onNavigate} className="hover:text-[var(--bs-ink)] hover:underline whitespace-nowrap shrink-0 transition-colors">About</NavAnchor>
            <a href="https://store.bansify.com" target="_blank" rel="noreferrer" className="hover:text-[var(--bs-ink)] hover:underline whitespace-nowrap shrink-0 transition-colors">Store</a>
          </nav>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4 text-[13.5px] font-medium">
          <NavAnchor page="ecosystem" onNavigate={onNavigate} className="hidden sm:inline hover:text-[var(--bs-ink)] hover:underline text-[var(--bs-muted)] whitespace-nowrap shrink-0 transition-colors">Ecosystem</NavAnchor>
          <NavAnchor page="products" onNavigate={onNavigate} className="hidden sm:inline hover:text-[var(--bs-ink)] hover:underline text-[var(--bs-muted)] whitespace-nowrap shrink-0 transition-colors">Products</NavAnchor>
          <NavAnchor page="docs" onNavigate={onNavigate} className="hidden sm:inline hover:text-[var(--bs-ink)] hover:underline text-[var(--bs-muted)] whitespace-nowrap shrink-0 transition-colors">Docs</NavAnchor>
          <a href="https://github.com/Bansify" target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1 hover:text-[var(--bs-ink)] hover:underline text-[var(--bs-muted)] whitespace-nowrap shrink-0 transition-colors">GitHub</a>

          {/* Auth-aware right end: Sign in only when anonymous, else scalloped avatar */}
          {loading ? (
            <span className="bs-scallop-mask w-9 h-9 bg-[var(--bs-subcard)] animate-pulse" aria-hidden="true" />
          ) : authenticated && data?.user ? (
            <button
              ref={avatarBtnRef}
              onClick={handleAvatarClick}
              className="bs-scallop-mask w-9 h-9 overflow-hidden flex items-center justify-center text-xs font-semibold text-white cursor-pointer hover:brightness-110 transition-all shrink-0"
              style={{
                background: data.user.avatarUrl ? '#e4e1ec' : avatarColorFor(data.user.email || data.user.username || data.user.name || 'u'),
              }}
              aria-label="Bansify Account"
            >
              {data.user.avatarUrl ? (
                <img src={data.user.avatarUrl} alt={data.user.name || data.user.email} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                initialsFromAccount(data.user as any)
              )}
            </button>
          ) : (
            <a
              href={signInHref}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Sign in
            </a>
          )}
        </nav>
      </div>
    </header>
  );
};
