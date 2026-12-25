# Changelog

All notable changes to the Bansify website. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- `docs/` - architecture, build, deployment, branding, SEO and content guides.
- `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, this changelog.

### Changed
- Aligned the entire UI design system, color palette, typography (`Space Grotesk`),
  scalloped icon/avatar badges, connected list rows, tonal surfaces, pill buttons,
  and account menu fallback styles with `Bansify/accounts` Expressive Material You
  (light `#f7f5fa` / `#eceaf3` / `#4b46c8`, dark `#121118` / `#201e28` / `#c2c0ff`).
- Updated `ThemeContext` to sync `data-theme` and `body.dark` / `body.light` alongside
  `html.dark` / `html.light`.
- Synced `index.html` theme-color metadata and `public/shell/bansify-shell.css` tokens.
- Official Bansify logo applied everywhere: `logo.png`, `og-image.png`, favicons
  (16/32/48 + `.ico`), Apple touch icons, PWA icons (48→512 + maskable) and `logo.svg`.

## [1.0.0]

- Public site: home, ecosystem, products, solutions, docs, company and contact pages,
  shared Bansify account entry, light/dark theme, structured data and sitemap.
