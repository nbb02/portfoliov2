# Portfolio

Personal portfolio for Nathaniel Berres. React + TypeScript + Vite, with a
paper/ink/teal visual system, 3D hero, scroll-driven journey, and project case
studies.

## Routes

- `/` — v2 home
- `/projects` — project index + project overviews (`client-portal`, `logistics`,
  `vitech`, `load-balancer-monitoring`, `finance`, `huntxp`,
  `recycling-platform`, `virtual-office`, `printset`). PrintSet also has an
  in-page showcase at `/projects/printset?view=showcase`.
- `/references` — credits and asset licenses
- `/v1` — preserved v1 portfolio
- `/desktop` — 3D desktop easter egg

## Setup

```bash
npm install
npm run dev
```

## Analytics

Page views and Core Web Vitals come from Cloudflare Web Analytics through the
beacon in `index.html`. It is cookieless and only loads when
`VITE_CF_ANALYTICS_TOKEN` is set, so local dev is never counted. Single-page
route changes are measured automatically.

To enable it, add the site in the Cloudflare dashboard (Web Analytics -> Add a
site), then copy the token into `.env.local`:

```bash
VITE_CF_ANALYTICS_TOKEN=...
```

The token is public once it is inlined into the built HTML; that is expected for
this kind of beacon.

## Scripts

```bash
npm run dev      # Vite dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
npm run lint     # ESLint
npm run deploy   # build, then commit + push dist/ to nbb02.github.io
```

## Deploy

`dist/` is intentionally its own git repo pointing at
`https://github.com/nbb02/nbb02.github.io.git`, because that is the user-site
repo GitHub Pages serves at the domain root. The parent repo ignores `dist/`,
so the source and deploy histories stay separate.

`npm run deploy` builds the site, commits the output inside `dist/`, and pushes
`main`. GitHub Pages then serves it at `https://nbb02.github.io/`.

## Notes

- The app uses `HashRouter`, so routes are served as `/#/projects/...`. This
  keeps static hosting simple but is not ideal for SEO.
- 3D route chunks (`three`, the journey, the hero laptop/Rubik's cube) are
  lazy-loaded.
- `.local/` holds private working notes (`HANDOFF.md`, `crm.md`, mocks) and is
  git-ignored.
