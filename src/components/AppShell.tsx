import React, { useState } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SOCIAL_LINKS } from '../data/social';

export interface ShellNavItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: string;
}

export interface RailItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  url?: string;
  logoSrc?: string;
}

interface AppShellProps {
  title?: string;
  navItems: ShellNavItem[];
  activeNav: string;
  onNavSelect: (id: string) => void;
  brandName: string;
  brandLogoSrc?: string;
  searchSlot?: React.ReactNode;
  panelFooter?: React.ReactNode;
  dock?: RailItem[];
  profileName?: string;
  profileEmail?: string;
  profileAvatar?: string;
  onProfileClick?: () => void;
  children: React.ReactNode;
}

/* Expressive Material You icon tones cycling identically to Bansify/accounts */
const NAV_ICON_TONES = [
  'text-[#0d3d7a] dark:text-[#d3e2fc]', // blue
  'text-[#4b1c80] dark:text-[#e8d5fc]', // purple
  'text-[#115c2d] dark:text-[#cdefd8]', // mint
  'text-[#741945] dark:text-[#f6d4e3]', // rose
  'text-[#0c5166] dark:text-[#cdeaf4]', // cyan
  'text-[#63380a] dark:text-[#f3ddc4]', // peach
];

const DOCK_TONES = [
  'tone-blue',
  'tone-purple',
  'tone-mint',
  'tone-peach',
  'tone-cyan',
  'tone-rose',
];

/* ── Brand & Dock tiles (Bansify/accounts Expressive scallop geometry) ── */

const BrandTile: React.FC<{ src: string; name: string }> = ({ src, name }) => (
  <span className="bs-scallop-mask w-10 h-10 bg-[var(--bs-brand)] overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-[1.03]">
    <img src={src} alt={name} className="w-full h-full object-cover" />
  </span>
);

const DockTile: React.FC<{ item: RailItem; toneClass: string; active?: boolean }> = ({
  item,
  toneClass,
  active,
}) => {
  const [failed, setFailed] = useState(false);
  const Icon = item.icon;
  return (
    <span
      className={`bs-scallop-badge ${toneClass} w-10 h-10 transition-transform duration-150 group-hover:scale-105 ${
        active ? 'scale-105 ring-2 ring-[var(--bs-brand-ink)] ring-offset-2 ring-offset-[var(--bs-subcard-low)] rounded-full' : ''
      }`}
    >
      {item.logoSrc && !failed ? (
        <img
          src={item.logoSrc}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="bs-scallop-mask w-full h-full object-cover"
        />
      ) : (
        <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} />
      )}
    </span>
  );
};

/* ── Left drawer nav item (exact Bansify/accounts .bs-nav-item) ───────── */

const PanelRow: React.FC<{
  item: ShellNavItem;
  index: number;
  active: boolean;
  open: boolean;
  onClick: () => void;
}> = ({ item, index, active, open, onClick }) => {
  const Icon = item.icon;
  const iconTone = active ? 'text-white' : NAV_ICON_TONES[index % NAV_ICON_TONES.length];

  return (
    <button
      type="button"
      onClick={onClick}
      title={item.label}
      aria-label={item.label}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex items-center min-h-[46px] rounded-full cursor-pointer transition-colors duration-150 ${
        open ? 'w-full gap-3 px-3.5 py-2.5 text-left' : 'w-[46px] h-[46px] justify-center p-0'
      } ${
        active
          ? 'bg-[var(--bs-brand)] text-white font-semibold'
          : 'bg-transparent text-[var(--bs-muted)] hover:bg-[var(--bs-subcard)] hover:text-[var(--bs-ink)] font-medium'
      }`}
    >
      {Icon && (
        <span className={`flex items-center justify-center shrink-0 transition-colors ${iconTone}`}>
          <Icon className="w-[20px] h-[20px]" strokeWidth={active ? 2 : 1.75} />
        </span>
      )}

      {open && (
        <>
          <span className="min-w-0 truncate text-[15px] leading-snug tracking-[-0.01em] whitespace-nowrap">
            {item.label}
          </span>
          {item.badge && (
            <span
              className={`ml-auto text-[12px] font-semibold tabular-nums shrink-0 ${
                active ? 'text-white/85' : 'text-[var(--bs-outline)]'
              }`}
            >
              {item.badge}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export const AppShell: React.FC<AppShellProps> = ({
  title,
  navItems,
  activeNav,
  onNavSelect,
  brandName,
  brandLogoSrc = '/assets/brand/logo.png',
  searchSlot,
  panelFooter,
  dock,
  profileName,
  profileEmail,
  profileAvatar,
  onProfileClick,
  children,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);
  const [panes, setPanes] = useState<RailItem[]>([]);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const openPane = (item: RailItem) =>
    setPanes((list) => (list.some((p) => p.id === item.id) ? list : [...list, item].slice(-2)));

  const togglePaneCollapse = (id: string) => setCollapsed((map) => ({ ...map, [id]: !map[id] }));
  const initial = (profileName || 'B').slice(0, 1).toUpperCase();

  const avatar = (size = 'w-10 h-10 text-[13px]') => (
    <span
      className={`bs-scallop-mask ${size} bg-[var(--bs-brand)] text-white flex items-center justify-center font-semibold shrink-0 overflow-hidden`}
    >
      {profileAvatar ? (
        <img src={profileAvatar} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        initial
      )}
    </span>
  );

  const browse = navItems.slice(0, 5);
  const ecosystem = navItems.slice(5);

  const handleSelect = (id: string) => {
    setMobileNav(false);
    onNavSelect(id);
  };

  const panel = (variant: 'desktop' | 'drawer') => {
    const isOpen = variant === 'drawer' ? true : open;
    return (
      <div
        className={`bs-corner-scallop-top relative flex h-full flex-col justify-between overflow-hidden rounded-r-[24px] bg-[var(--bs-subcard-low)] transition-[width] duration-200 ${
          isOpen ? 'w-[288px] p-4' : 'w-[76px] py-4 px-2.5'
        }`}
      >
        {/* Top brand header */}
        <div
          className={`relative z-10 flex items-center h-11 mb-4 shrink-0 ${
            isOpen ? 'justify-between gap-2.5' : 'justify-center'
          }`}
        >
          <button
            type="button"
            onClick={() => (variant === 'drawer' ? setMobileNav(false) : setOpen((v) => !v))}
            title={isOpen ? 'Collapse panel' : 'Expand panel'}
            aria-label={isOpen ? 'Collapse panel' : 'Expand panel'}
            aria-expanded={isOpen}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer shrink-0 rounded-full"
          >
            <BrandTile src={brandLogoSrc} name={brandName} />
            {isOpen && (
              <span className="text-[21px] font-semibold tracking-[-0.02em] leading-none text-[var(--bs-ink)] whitespace-nowrap truncate">
                {brandName}
              </span>
            )}
          </button>

          {isOpen && (
            <button
              type="button"
              onClick={() => (variant === 'drawer' ? setMobileNav(false) : setOpen(false))}
              title={variant === 'drawer' ? 'Close menu' : 'Collapse panel'}
              aria-label={variant === 'drawer' ? 'Close menu' : 'Collapse panel'}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--bs-subcard)] text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-high)] hover:text-[var(--bs-ink)] cursor-pointer shrink-0 transition-colors"
            >
              {variant === 'drawer' ? (
                <X className="w-[18px] h-[18px]" strokeWidth={1.85} />
              ) : (
                <ChevronLeft className="w-[18px] h-[18px]" strokeWidth={1.85} />
              )}
            </button>
          )}
        </div>

        {/* Navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`relative z-10 flex-1 min-h-0 overflow-y-auto flex flex-col gap-1 ${
            isOpen ? '' : 'items-center'
          }`}
        >
          {browse.map((item, idx) => (
            <PanelRow
              key={item.id}
              item={item}
              index={idx}
              active={activeNav === item.id}
              open={isOpen}
              onClick={() => handleSelect(item.id)}
            />
          ))}

          <div className={`my-2.5 flex items-center ${isOpen ? 'px-3.5' : 'justify-center w-10'}`}>
            <span className="block h-px w-full bg-[var(--bs-subborder)]" />
          </div>

          {ecosystem.map((item, idx) => (
            <PanelRow
              key={item.id}
              item={item}
              index={idx + browse.length}
              active={activeNav === item.id}
              open={isOpen}
              onClick={() => handleSelect(item.id)}
            />
          ))}
        </nav>

        {/* Footer: expand trigger when collapsed + Expressive profile card */}
        <div className="relative z-10 shrink-0 mt-3 space-y-2.5">
          {!isOpen && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                title="Expand panel"
                aria-label="Expand panel"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--bs-subcard)] text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-high)] hover:text-[var(--bs-ink)] cursor-pointer transition-colors"
              >
                <ChevronRight className="w-[18px] h-[18px]" strokeWidth={1.85} />
              </button>
            </div>
          )}

          {isOpen && panelFooter && (
            <div className="px-3 text-[12px] text-[var(--bs-muted)] leading-relaxed">
              {panelFooter}
            </div>
          )}

          <div
            className={`flex items-center transition-colors ${
              isOpen
                ? 'justify-between gap-2.5 p-3 rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)]'
                : 'flex-col gap-2 p-1.5 rounded-full bg-[var(--bs-subcard)]'
            }`}
          >
            <button
              type="button"
              onClick={onProfileClick}
              title={profileEmail || 'Bansify Account'}
              aria-label="Open Bansify Account menu"
              className={`flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer text-left ${
                isOpen ? '' : 'justify-center'
              }`}
            >
              {avatar()}
              {isOpen && (
                <span className="min-w-0 flex-1">
                  <span className="block text-[14.5px] font-medium text-[var(--bs-ink)] truncate leading-tight">
                    {profileName || 'Bansify Account'}
                  </span>
                  <span className="block text-[12px] text-[var(--bs-muted)] truncate leading-tight mt-0.5">
                    {profileEmail || 'Sign in to sync'}
                  </span>
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--bs-subcard-high)] text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-highest)] hover:text-[var(--bs-ink)] cursor-pointer shrink-0 transition-colors"
            >
              {isDark ? <Sun className="w-[17px] h-[17px]" strokeWidth={1.85} /> : <Moon className="w-[17px] h-[17px]" strokeWidth={1.85} />}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bs-corner-scallop-top relative flex h-[100dvh] w-full overflow-hidden bg-[var(--bs-canvas)] text-[var(--bs-ink)]">
      {/* Left Navigation Drawer (Desktop) */}
      <div className="hidden md:block shrink-0 z-20">{panel('desktop')}</div>

      {/* Mobile Navigation Drawer */}
      {mobileNav && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNav(false)}
            className="absolute inset-0 bg-[#0d0c12]/50 backdrop-blur-[2px] cursor-default"
          />
          <div className="relative h-full w-[288px] max-w-[calc(100vw-24px)] shadow-2xl">
            {panel('drawer')}
          </div>
        </div>
      )}

      {/* Center Column: Top Bar + Scrollable Expressive Content */}
      <div className="relative z-10 flex flex-1 min-w-0 flex-col">
        {/* Top Bar (64px flush, matching Bansify/accounts .bs-top) */}
        <header className="h-16 shrink-0 flex items-center gap-3 px-4 md:px-6 bg-[var(--bs-canvas)]/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileNav(true)}
            aria-label="Open navigation"
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[var(--bs-ink)] hover:bg-[var(--bs-subcard)] cursor-pointer shrink-0 transition-colors"
          >
            <Menu className="w-5 h-5" strokeWidth={1.85} />
          </button>

          {searchSlot ? (
            <div className="flex-1 min-w-0 max-w-[680px] h-11 flex items-center px-4 rounded-full bg-[var(--bs-subcard)] focus-within:bg-[var(--bs-subcard-high)] focus-within:ring-2 focus-within:ring-[var(--bs-brand-ink)]/40 transition-all">
              {searchSlot}
            </div>
          ) : (
            <div className="flex-1 min-w-0 flex items-center gap-3">
              <span className="text-[19px] font-medium tracking-[-0.015em] text-[var(--bs-ink)] truncate">
                {title || brandName}
              </span>
            </div>
          )}

          {/* Right Utilities: Social quick links + Mobile avatar */}
          <div className="ml-auto flex items-center gap-1.5 shrink-0">
            <div className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-[var(--bs-subcard)]">
              {SOCIAL_LINKS.slice(0, 5).map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${social.label} · ${social.handle}`}
                    aria-label={`${social.label} ${social.handle}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-high)] hover:text-[var(--bs-brand-ink)] transition-colors shrink-0"
                  >
                    <Icon className="w-[15px] h-[15px]" strokeWidth={1.85} />
                  </a>
                );
              })}
              {SOCIAL_LINKS.slice(5).map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${social.label} · ${social.handle}`}
                    aria-label={`${social.label} ${social.handle}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-high)] hover:text-[var(--bs-brand-ink)] transition-colors shrink-0"
                  >
                    <Icon className="w-[15px] h-[15px]" strokeWidth={1.85} />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bs-subcard)] text-[var(--bs-muted)] hover:bg-[var(--bs-subcard-high)] hover:text-[var(--bs-ink)] cursor-pointer shrink-0 transition-colors"
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" strokeWidth={1.85} /> : <Moon className="w-[18px] h-[18px]" strokeWidth={1.85} />}
            </button>

            <button
              type="button"
              onClick={onProfileClick}
              title={profileEmail || 'Bansify Account'}
              aria-label="Open Bansify Account menu"
              className="md:hidden cursor-pointer shrink-0 rounded-full"
            >
              {avatar('w-9 h-9 text-[12px]')}
            </button>
          </div>
        </header>

        {/* Scrollable Content Region */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden px-4 sm:px-6 pb-10 pt-2">
          <div className="mx-auto w-full max-w-[980px]">{children}</div>
        </main>
      </div>

      {/* Live In-App Preview Panes (preserved from original shell, restyled to Material You Expressive) */}
      {panes.map((item, idx) => {
        const isCollapsed = !!collapsed[item.id];
        const tone = DOCK_TONES[idx % DOCK_TONES.length];
        return (
          <section
            key={item.id}
            className={`hidden lg:flex shrink-0 flex-col overflow-hidden bg-[var(--bs-subcard-low)] border-l border-[var(--bs-subborder)] z-20 transition-[width] duration-200 ${
              isCollapsed ? 'w-[68px]' : 'w-[36%] max-w-[520px]'
            }`}
            aria-label={item.label}
          >
            <div
              className={`flex items-center gap-2.5 h-16 px-3 shrink-0 border-b border-[var(--bs-subborder)] ${
                isCollapsed ? 'justify-center px-0' : ''
              }`}
            >
              {isCollapsed ? (
                <button
                  type="button"
                  onClick={() => togglePaneCollapse(item.id)}
                  title={`Expand ${item.label}`}
                  aria-label={`Expand ${item.label}`}
                  className="group flex items-center justify-center cursor-pointer"
                >
                  <DockTile item={item} toneClass={tone} />
                </button>
              ) : (
                <>
                  <DockTile item={item} toneClass={tone} />
                  <span className="text-[14px] font-medium text-[var(--bs-ink)] truncate">{item.label}</span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] text-[12px] font-semibold text-[var(--bs-brand-ink)] transition-colors whitespace-nowrap shrink-0"
                    >
                      Open tab <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.85} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => togglePaneCollapse(item.id)}
                    title="Collapse pane"
                    aria-label="Collapse pane"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--bs-muted)] hover:bg-[var(--bs-subcard)] hover:text-[var(--bs-ink)] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.85} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanes((list) => list.filter((p) => p.id !== item.id))}
                    title="Close pane"
                    aria-label="Close pane"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--bs-muted)] hover:bg-[var(--bs-subcard)] hover:text-[var(--bs-ink)] cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" strokeWidth={1.85} />
                  </button>
                </>
              )}
            </div>
            {!isCollapsed && item.url && (
              <iframe src={item.url} title={item.label} className="flex-1 w-full border-0 bg-[var(--bs-canvas)]" loading="lazy" />
            )}
          </section>
        );
      })}

      {/* Right Expressive App Dock (Desktop) */}
      {dock && dock.length > 0 && (
        <aside
          className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2.5 rounded-l-[24px] bg-[var(--bs-subcard-low)] py-4 z-20 overflow-y-auto"
          aria-label="Bansify apps"
        >
          <button
            type="button"
            onClick={onProfileClick}
            title={profileEmail || 'Bansify Account'}
            aria-label="Open Bansify Account menu"
            className="cursor-pointer transition-transform duration-150 hover:scale-105"
          >
            {avatar('w-10 h-10 text-[13px]')}
          </button>

          <div className="w-6 h-px bg-[var(--bs-subborder)] my-0.5" />

          {dock.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openPane(item)}
              title={item.label}
              aria-label={`Open ${item.label}`}
              className="group cursor-pointer flex items-center justify-center"
            >
              <DockTile
                item={item}
                toneClass={DOCK_TONES[idx % DOCK_TONES.length]}
                active={panes.some((p) => p.id === item.id)}
              />
            </button>
          ))}
        </aside>
      )}
    </div>
  );
};
