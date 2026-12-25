/**
 * Bansify Website - Account switcher (port of drive's accountMenuWidget)
 * Same Google-style sheet that Mail/Drive use, hosted at accounts.bansify.com/widget/account-menu.js
 * Falls back to inline shadow-DOM sheet when widget unreachable/offline.
 */
import {
  ACCOUNT_WIDGET_URL,
  ACCOUNTS_API_ORIGIN,
  ACCOUNTS_WEB_ORIGIN,
  APP_DOMAIN,
  ECOSYSTEM_NAME,
} from "../config/brand";
import type { GothwadAccountItem, GothwadSsoUser } from "./gothwadSso";

export interface GothwadAccountMenuOptions {
  appDomain?: string;
  accountsWebOrigin?: string;
  accountsApiOrigin?: string;
  ecosystemName?: string;
  theme?: "light" | "dark" | "system";
  anchorEl?: HTMLElement | null;
  nextUrl?: string;
  manageAccountHref?: string;
  accountHref?: (acct: GothwadAccountItem) => string;
  onSwitchAccount?: (acct: GothwadAccountItem) => void | Promise<void>;
  onSignOutAccount?: (slotId: string) => void | Promise<void>;
  onSignOutAll?: () => void | Promise<void>;
  onClose?: () => void;
  onError?: (msg: string) => void;
  extraActions?: { label: string; onClick: () => void }[];
}

export interface GothwadAccountMenuState {
  user: GothwadSsoUser | null;
  accounts: GothwadAccountItem[];
  activeId: string | null;
  authuser: number;
}

export interface GothwadAccountMenuController {
  isOpen(): boolean;
  open(state: GothwadAccountMenuState, opts?: GothwadAccountMenuOptions): void;
  update(patchState: Partial<GothwadAccountMenuState>, patchOpts?: Partial<GothwadAccountMenuOptions>): void;
  close(): void;
}

declare global {
  interface Window {
    GothwadAccountMenu?: GothwadAccountMenuController;
  }
}

const AVATAR_PALETTE = ["#4b46c8", "#0d3d7a", "#4b1c80", "#115c2d", "#0c5166", "#63380a", "#741945", "#3e39b3"];

function esc(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch] || ch));
}

export function avatarColorFor(seed: string): string {
  const s = String(seed || "u").toLowerCase();
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

export function initialsFrom(name?: string, fallback?: string): string {
  const full = String(name || fallback || "?").trim();
  const parts = full.split(/[\s._@-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return full.slice(0, 1).toUpperCase() || "?";
}

export function initialsFromAccount(item?: Partial<GothwadAccountItem | GothwadSsoUser> | null): string {
  const full = `${item?.firstName || ""} ${item?.lastName || ""}`.trim() || String(item?.name || (item as any)?.username || "?").trim();
  return initialsFrom(full);
}

const FALLBACK_CSS = `
.gw-layer{--gw-scallop:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23000' d='M50,4 C57,4 60,11 67,13 C74,15 80,10 85,17 C90,24 86,31 89,38 C92,45 97,47 96,54 C95,61 88,63 85,70 C82,77 86,83 80,88 C74,93 67,89 60,92 C53,95 51,98 44,96 C37,94 36,88 29,86 C22,84 16,88 11,82 C6,76 10,69 7,62 C4,55 2,52 4,45 C6,38 12,37 14,30 C16,23 11,17 18,12 C25,7 32,11 39,8 C46,5 43,4 50,4 Z'/%3E%3C/svg%3E");--gw-surface:#f7f5fa;--gw-card:#eceaf3;--gw-card-hover:#e4e1ec;--gw-text:#1c1b22;--gw-subtext:#53515e;--gw-accent:#4b46c8;--gw-danger:#ba1a1a;--gw-danger-bg:#f6d4e3;--gw-border:rgba(122,119,135,0.22);--gw-shadow:0 20px 48px rgba(18,17,24,0.18),0 4px 12px rgba(18,17,24,0.08);position:fixed;inset:0;z-index:2147483000;font-family:'Space Grotesk',system-ui,-apple-system,sans-serif;color:var(--gw-text)}
.gw-layer[data-theme="dark"]{--gw-surface:#121118;--gw-card:#201e28;--gw-card-hover:#2a2833;--gw-text:#e6e3ee;--gw-subtext:#c7c4d3;--gw-accent:#c2c0ff;--gw-danger:#ffb4ab;--gw-danger-bg:rgba(147,0,10,0.35);--gw-border:rgba(199,196,211,0.12);--gw-shadow:0 20px 48px rgba(0,0,0,0.58),0 4px 12px rgba(0,0,0,0.36)}
.gw-backdrop{position:fixed;inset:0;background:rgba(13,12,18,0.42);backdrop-filter:blur(2px)}
.gw-sheet{position:fixed;inset:0;display:flex;flex-direction:column;background:var(--gw-surface);overflow-y:auto;padding:16px 18px 22px}
@media(min-width:640px){.gw-backdrop{background:transparent;backdrop-filter:none}.gw-sheet{inset:auto;top:var(--gw-top,60px);right:var(--gw-right,16px);width:388px;max-width:calc(100vw - 24px);border-radius:28px;border:1px solid var(--gw-border);box-shadow:var(--gw-shadow)}}
.gw-topbar{display:flex;justify-content:flex-end;margin-bottom:6px}
.gw-close{width:36px;height:36px;border:none;border-radius:999px;background:var(--gw-card);color:var(--gw-subtext);cursor:pointer;font-size:18px;transition:background .14s,color .14s}
.gw-close:hover{background:var(--gw-card-hover);color:var(--gw-text)}
.gw-stack{display:flex;flex-direction:column;gap:2px}
.gw-hero{display:flex;align-items:center;gap:14px;background:var(--gw-card);padding:18px;border-radius:24px 24px 4px 4px}
.gw-avatar{display:inline-grid;place-items:center;-webkit-mask:var(--gw-scallop) no-repeat center/contain;mask:var(--gw-scallop) no-repeat center/contain;overflow:hidden;color:#fff;font-weight:600;flex-shrink:0}
.gw-avatar img{width:100%;height:100%;object-fit:cover;display:block}
.gw-hero-name{font-size:18px;font-weight:600;color:var(--gw-text);letter-spacing:-0.015em}
.gw-hero-email{font-size:13px;color:var(--gw-subtext);margin-top:2px}
.gw-row{display:flex;align-items:center;gap:14px;width:100%;min-height:56px;padding:10px 18px;border:none;border-radius:4px;background:var(--gw-card);color:var(--gw-text);text-align:left;text-decoration:none;font-size:14.5px;font-weight:500;cursor:pointer;box-sizing:border-box;transition:background .14s}
.gw-row:hover{background:var(--gw-card-hover)}
.gw-row.is-last{border-radius:4px 4px 24px 24px}
.gw-acct-meta{flex:1;min-width:0}
.gw-acct-name{display:block;font-size:14.5px;font-weight:500;color:var(--gw-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gw-acct-email{display:block;font-size:12.5px;color:var(--gw-subtext);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gw-manage-pill{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;margin-top:14px;padding:0 22px;border-radius:999px;background:#4b46c8;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;box-sizing:border-box;transition:filter .14s}
.gw-manage-pill:hover{filter:brightness(1.08)}
.gw-extra-group{display:flex;flex-direction:column;gap:2px;margin-top:10px}
.gw-extra-group .gw-row{border-radius:20px}
`;

function renderAvatarHtml(acct: Partial<GothwadAccountItem>, sizePx: number): string {
  const bg = avatarColorFor((acct as any).username || (acct as any).email || (acct as any).name || "u");
  const label = esc(initialsFromAccount(acct));
  const fontSize = Math.max(13, Math.round(sizePx * 0.42));
  if ((acct as any).avatarUrl || (acct as any).avatar_url) {
    const url = esc((acct as any).avatarUrl || (acct as any).avatar_url);
    return `<span class="gw-avatar" style="width:${sizePx}px;height:${sizePx}px;background:${bg};font-size:${fontSize}px;"><img src="${url}" alt="" referrerpolicy="no-referrer" /></span>`;
  }
  return `<span class="gw-avatar" style="width:${sizePx}px;height:${sizePx}px;background:${bg};font-size:${fontSize}px;">${label}</span>`;
}

class FallbackAccountMenu implements GothwadAccountMenuController {
  private hostEl: HTMLDivElement | null = null;
  private layerEl: HTMLDivElement | null = null;
  private state: GothwadAccountMenuState = { user: null, accounts: [], activeId: null, authuser: 0 };
  private opts: GothwadAccountMenuOptions = {};
  private onKey = (e: KeyboardEvent) => { if (e.key === "Escape") this.close(); };
  isOpen() { return Boolean(this.hostEl); }
  open(state: GothwadAccountMenuState, opts: GothwadAccountMenuOptions = {}) {
    this.state = { ...this.state, ...state };
    this.opts = { ...opts };
    if (!this.hostEl && typeof document !== "undefined") {
      this.hostEl = document.createElement("div");
      const shadow = (this.hostEl as any).attachShadow ? this.hostEl.attachShadow({ mode: "open" }) : this.hostEl;
      const style = document.createElement("style");
      style.textContent = FALLBACK_CSS;
      this.layerEl = document.createElement("div");
      this.layerEl.className = "gw-layer";
      shadow.appendChild(style);
      shadow.appendChild(this.layerEl);
      document.body.appendChild(this.hostEl);
      window.addEventListener("keydown", this.onKey);
    }
    this.render();
  }
  update(patchState: Partial<GothwadAccountMenuState>, patchOpts?: Partial<GothwadAccountMenuOptions>) {
    this.state = { ...this.state, ...patchState };
    if (patchOpts) this.opts = { ...this.opts, ...patchOpts };
    if (this.isOpen()) this.render();
  }
  close() {
    if (!this.hostEl) return;
    this.hostEl.remove();
    this.hostEl = null;
    this.layerEl = null;
    window.removeEventListener("keydown", this.onKey);
    this.opts.onClose?.();
  }
  private render() {
    if (!this.layerEl) return;
    const isDark = this.opts.theme === "dark" || (this.opts.theme !== "light" && document.documentElement.classList.contains("dark"));
    this.layerEl.setAttribute("data-theme", isDark ? "dark" : "light");
    const rect = this.opts.anchorEl?.getBoundingClientRect?.();
    if (rect) {
      this.layerEl.style.setProperty("--gw-top", `${Math.max(12, Math.round(rect.bottom + 10))}px`);
      this.layerEl.style.setProperty("--gw-right", `${Math.max(12, Math.round(window.innerWidth - rect.right))}px`);
    }
    const active = this.state.user || (this.state.accounts[0] as any);
    const others = (this.state.accounts || []).filter((a) => (a.username || (a as any).email || "").toLowerCase() !== (active?.username || (active as any)?.email || "").toLowerCase());
    const webOrigin = this.opts.accountsWebOrigin || ACCOUNTS_WEB_ORIGIN;
    const nextUrl = this.opts.nextUrl || (typeof window !== "undefined" ? window.location.href : "");
    const addHref = `${webOrigin}/signin?choose=1&add=1&next=${encodeURIComponent(nextUrl)}`;
    const manageHref = this.opts.manageAccountHref || `${webOrigin}/u/${this.state.authuser}/me`;
    const extraActions = this.opts.extraActions || [];
    this.layerEl.innerHTML = `
      <div class="gw-backdrop" data-action="close"></div>
      <div class="gw-sheet" role="dialog" aria-modal="true" aria-label="${esc(ECOSYSTEM_NAME)} Account menu">
        <div class="gw-topbar"><button type="button" class="gw-close" data-action="close" aria-label="Close">&times;</button></div>
        <div class="gw-stack">
          <div class="gw-hero">${renderAvatarHtml(active || {}, 64)}<div class="gw-acct-meta"><div class="gw-hero-name">${esc(active?.name || active?.username || "Account")}</div><div class="gw-hero-email">${esc(active?.email || "")}</div></div></div>
          ${others.map((acct) => {
            const href = this.opts.accountHref ? this.opts.accountHref(acct) : `/u/${acct.authuser}/`;
            return `<a href="${esc(href)}" class="gw-row" data-switch="${esc(acct.id)}">${renderAvatarHtml(acct, 38)}<span class="gw-acct-meta"><span class="gw-acct-name">${esc(acct.name)}</span><span class="gw-acct-email">${esc(acct.email)}</span></span></a>`;
          }).join("")}
          <a href="${esc(addHref)}" class="gw-row"><span class="gw-acct-meta"><span class="gw-acct-name">+ Add another account</span></span></a>
          <button type="button" class="gw-row is-last" data-action="signout-active" style="color:var(--gw-danger);"><span class="gw-acct-meta"><span class="gw-acct-name" style="color:var(--gw-danger);">Sign out of ${esc(active?.email || active?.username || "account")}</span></span></button>
        </div>
        <a href="${esc(manageHref)}" class="gw-manage-pill"><span>Manage your ${esc(this.opts.ecosystemName || ECOSYSTEM_NAME)} Account</span></a>
        ${extraActions.length > 0 ? `<div class="gw-extra-group">${extraActions.map((a, idx) => `<button type="button" class="gw-row" data-extra="${idx}"><span class="gw-acct-meta"><span class="gw-acct-name">${esc(a.label)}</span></span></button>`).join("")}</div>` : ""}
      </div>
    `;
    this.layerEl.querySelectorAll('[data-action="close"]').forEach((el) => el.addEventListener("click", () => this.close()));
    this.layerEl.querySelectorAll("[data-switch]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if ((e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey) return;
        e.preventDefault();
        const id = el.getAttribute("data-switch");
        const target = this.state.accounts.find((a) => a.id === id);
        this.close();
        if (target) void this.opts.onSwitchAccount?.(target);
      });
    });
    this.layerEl.querySelector('[data-action="signout-active"]')?.addEventListener("click", () => {
      const slotId = this.state.activeId || this.state.accounts[0]?.id || "a";
      this.close();
      if (this.opts.onSignOutAccount) void this.opts.onSignOutAccount(slotId);
      else void this.opts.onSignOutAll?.();
    });
    this.layerEl.querySelectorAll("[data-extra]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = Number(el.getAttribute("data-extra"));
        this.close();
        extraActions[idx]?.onClick?.();
      });
    });
  }
}

let preloadStarted = false;

export function preloadGothwadAccountMenu(): void {
  if (typeof window === "undefined") return;
  if (!window.GothwadAccountMenu) window.GothwadAccountMenu = new FallbackAccountMenu();
  if (preloadStarted) return;
  preloadStarted = true;
  try {
    if (!document.querySelector(`script[src="${ACCOUNT_WIDGET_URL}"]`)) {
      const script = document.createElement("script");
      script.type = "module";
      script.async = true;
      script.src = ACCOUNT_WIDGET_URL;
      document.head.appendChild(script);
    }
  } catch {}
}

export function openGothwadAccountMenu(state: GothwadAccountMenuState, opts: GothwadAccountMenuOptions): void {
  preloadGothwadAccountMenu();
  window.GothwadAccountMenu?.open(state, {
    appDomain: APP_DOMAIN,
    accountsWebOrigin: ACCOUNTS_WEB_ORIGIN,
    accountsApiOrigin: `${ACCOUNTS_API_ORIGIN}/api`,
    ecosystemName: ECOSYSTEM_NAME,
    ...opts,
  });
}

export const preloadAccountMenuWidget = preloadGothwadAccountMenu;
export const openAccountMenu = openGothwadAccountMenu;
