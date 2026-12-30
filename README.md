# Mirpworks

Version 1 of the official website for Mirpworks, an independent game and application development studio.

## December 30, 2026 documentation review

The site remains a static studio showcase. The project catalog in `src/data/projects.js` drives the public cards and detail pages; editing it changes the published site. This documentation pass does not alter public project status or launch links.

The current LGSW design supports capacity-based Gear slots (1/2/3), a separate Relic system, and a five-item bank; the public overview's “one item” wording is historical. The playable catalog reached 914 Adventures after the reviewed pilot. The Sunday task remains planning-only. Review public copy separately before changing it.

Arrow and Maze remain playable prelaunch/testing builds, not final releases. Maze's QA zoom is restricted to Classic Expert, not normal play. The physical iPhone pass covers that specific QA flow only. The Hole project is on hold: its existing public build stops at Floor 3; Floor 4 is QA-only. Winkbound, Zombie Swarm, Stillwater Camp Mystery, and Slabberjaws are also on hold. Existing links may remain available without implying active development. Public status labels and copy need a separately approved review before changing the site.

## December 21, 2026 status (historical)

**Live.** Project artwork is served in lighter responsive formats ([#3](https://github.com/mirpkered/mirpworks/pull/3)). Build checks cover the Maze and Arrow links ([#2](https://github.com/mirpkered/mirpworks/pull/2)), as well as the Let’s Go, Shall We? and Why Is There a Hole in the Middle of Town? project pages and launch destinations ([#4](https://github.com/mirpkered/mirpworks/pull/4)).

**Next.** Add project entries or revise launch links when a project reaches an approved release milestone; validate the route and destination before publishing.

## Technology

The site is generated with a small, dependency-free Node.js build. Shared layouts, project metadata, and page content live in `src/`; the production-ready static site is written to `dist/`. This keeps the site fast, easy to maintain, and straightforward to deploy on Cloudflare Pages.

## Requirements

- Node.js 20 or newer

No package installation is required.

## Local development

```sh
npm run dev
```

Open `http://localhost:4173`. The local server rebuilds before starting.

## Production build

```sh
npm run build
```

The output directory is `dist`.

Run project checks with:

```sh
npm run check
```

## Cloudflare Pages

Recommended settings:

- Production branch: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node.js version: 20 or newer

No environment variables, Functions, database, authentication, analytics, or custom-domain configuration are required.

## Content structure

- `src/data/projects.js` — central project metadata
- `src/site.js` — reusable layout, cards, and page templates
- `src/styles.css` — site-wide responsive design system
- `src/brand-integration.css` — logo placement in the shared wordmark and home hero
- `src/assets/brand/` — original supplied logo and tightly framed logo crops
- `src/script.js` — mobile navigation and small progressive enhancements
- `scripts/build.mjs` — static route generator
- `scripts/check.mjs` — route, link, and markup checks

Future studio and editorial sections can be added through the existing route generator without changing the public architecture.

## Generated artwork

The home-page hero artwork was created for Mirpworks with OpenAI image generation and contains no project-specific gameplay claims.

© 2026 Mirpworks
