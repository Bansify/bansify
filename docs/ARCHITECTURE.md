# Architecture

Static single-page app. No router library: `App.tsx` owns the current page in state and keeps
the URL in step with `history.pushState`.

## Routing

```text
ROUTES = home | ecosystem | products | solutions | docs | company | contact
```

- `pageFromPathname()` maps `window.location.pathname` to a page, falling back to `home`.
- `/u/<slot>/...` account-slot prefixes are stripped before the match, so a signed-in user
  can share the same URL.
- Navigation calls `pushState`; `popstate` re-reads the path, so back/forward work.
- Deep links survive a refresh because Cloudflare Pages serves `index.html` for every
  unmatched path (`public/_redirects`, last rule).

## Layout

```text
App.tsx
├── AppShell          chrome around every page: Navbar, PortalBar, Footer, error boundary
│   ├── Navbar        brand mark, primary nav (src/data/nav.ts), theme switch, account entry
│   ├── PortalBar     ecosystem strip of subdomain links (src/data/dock.ts)
│   └── Footer
├── PageShell         per-page frame: breadcrumbs, title block, brand mark
└── page              Home | Ecosystem | Products | Solutions | Docs | Company | Contact
```

`ErrorBoundary` catches a render failure and shows a recoverable screen instead of a blank
page. `Breadcrumbs` is fed from the same route table, so the visible trail and the
`BreadcrumbList` structured data never disagree.

## Data

Content is data, not markup:

| File | Holds |
|---|---|
| `src/data/apps.ts` | the product catalogue: name, description, subdomain, category, repo, icon |
| `src/data/nav.ts` | primary navigation items and their icons |
| `src/data/dock.ts` | the ecosystem strip entries |
| `src/data/companyData.ts` | company facts for the company page and the structured data |
| `src/config/brand.ts` | domain and Accounts URLs, overridable with `VITE_*` variables |

Adding a product means editing `apps.ts` (plus `dock.ts` if it belongs in the strip) - no
component change.

## Theme

`src/context/ThemeContext.tsx` provides light/dark mode and keeps `html.dark`/`light`,
`data-theme`, and `body.dark`/`light` in sync. The palette and geometry match
`Bansify/accounts` Expressive Material You (`src/index.css`):

- **Light:** canvas `#f7f5fa`, tonal cards `#eceaf3` / `#e4e1ec`, ink `#1c1b22`, muted `#53515e`, brand `#4b46c8`.
- **Dark:** canvas `#121118`, tonal cards `#201e28` / `#2a2833`, ink `#e6e3ee`, muted `#c7c4d3`, brand fill `#4b46c8`, brand ink `#c2c0ff`.
- **Expressive pastel containers:** Blue (`#d3e2fc`/`#0d3d7a`), Purple (`#e8d5fc`/`#4b1c80`), Mint (`#cdefd8`/`#115c2d`), Peach (`#f3ddc4`/`#63380a`), Cyan (`#cdeaf4`/`#0c5166`), Rose (`#f6d4e3`/`#741945`).
- **Motifs:** `Space Grotesk`, scalloped icon/avatar masks (`.bs-scallop-mask` / `.bs-scallop-badge`), corner scallop decorations, and connected list rows (`.bs-group-list` / `.bs-group-row`).

## Account

`src/hooks/useGothwadSession.ts` + `src/lib/gothwadSso.ts` read the shared `.bansify.com`
session from the Accounts Worker; `src/lib/accountMenuWidget.ts` loads the central account
menu so the avatar menu is identical to Mail, Drive and Store. The site never stores a token:
the session lives in HttpOnly cookies on the Accounts domain.

## SEO surface

`index.html` carries the static meta tags and JSON-LD; `App.tsx` updates the per-route title,
description, canonical URL and breadcrumb structured data. Details in [SEO.md](SEO.md).
