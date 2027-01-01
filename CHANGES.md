# Changes from `main`

**Contributor:** Elielton Freitas Benacci (`@bnacci`)

**Comparison base:** `main` at `585b8c8` (`fix: rename "Submit Project" to "Submit a project" (#403)`). This document covers the current branch and its working tree as reviewed on 1 January 2027.

## Interface and experience

- Reworked the visual system with CSS tokens for light and dark themes, text, surfaces, borders, links, focus, errors, filters and chips. Tailwind utilities expose these tokens through `@theme inline`.
- Refined the home page, desktop and mobile navigation, footer, project listing and cards, project detail page, filters, FAQ, guidelines, privacy page and submission form.
- Added adventure themed illustrations and decorative assets under `public/images/adventure/`, as well as an SVG/React brand mark and application icons.
- Added reveal effects that respect the reduced motion preference.
- Updated error states, messages, the error page and the not found page.
- Kept the footer transparent over its theme illustration by design. Shared buttons retain the site's `rounded-4xl corner-squircle` shape.

## Components and routes

- Adopted shadcn components built on Base UI for buttons, checkboxes, inputs, selects, sheets and textareas. Project wrappers keep the site's existing tokens and visual style.
- Added `@triooo/named-routes` and integrated it with Next.js in `next.config.ts`. Internal links, canonical URLs, Open Graph metadata, breadcrumbs, the feed and the sitemap use generated route names from `src/routes.generated.ts`.
- Moved the getting started content to `/first-pr`. `/new-to-open-source` permanently redirects to the new route.
- Moved the submission form to `/projects/submit`. `/submit-project` permanently redirects to the new route.
- `named-routes.config.mjs` declares endpoints the generator cannot infer from page files, including the feed, sitemap and Open Graph images. `src/routes.generated.ts` is generated; do not edit it manually. After changing routes or their configuration, run `npm exec --package=@triooo/named-routes -- named-routes generate`.

## Data and metadata

- Improved GitHub API reads for project data, contribution guides and recent issues, with error handling and caching.
- Added an RSS feed, sitemap, robots metadata and shared metadata. Project pages provide their own metadata and structured data.
- Updated the project licence to MIT.

## Dependencies

### Added

| Dependency                 | Declared version | Purpose                                                |
| -------------------------- | ---------------- | ------------------------------------------------------ |
| `@base-ui/react`           | `^1.10.0`        | Accessible primitives used by the interface components |
| `@toolwind/corner-shape`   | `^0.0.8-3`       | Squircle corners in Tailwind                           |
| `@triooo/named-routes`     | `^2.2.0`         | Generate and use named routes                          |
| `class-variance-authority` | `^0.7.1`         | Component variants                                     |
| `cn`                       | `^0.5.2`         | Compose class names                                    |
| `next-themes`              | `^0.4.6`         | Theme provider                                         |
| `nextjs-toploader`         | `^3.9.17`        | App Router navigation progress bar                     |
| `tw-animate-css`           | `^1.5.0`         | Animation utilities                                    |
| `shadcn` (development)     | `^4.24.1`        | Configure and add interface components                 |

### Updated

| Dependency               | On `main`  | Current    |
| ------------------------ | ---------- | ---------- |
| `lucide-react`           | `1.94.0`   | `1.98.0`   |
| `@tailwindcss/turbopack` | `4.3.3`    | `4.3.5`    |
| `@types/node`            | `^22.20.8` | `^26.6.12` |
| `@vitejs/plugin-react`   | `^6.3.1`   | `^6.4.0`   |
| `eslint`                 | `^10`      | `^9.39.5`  |
| `eslint-config-prettier` | `^10.2.0`  | `^10.3.0`  |
| `tailwindcss`            | `4.3.3`    | `4.3.5`    |
| `typescript`             | `^5`       | `^5.9.3`   |

Next.js (`16.5.3`), React (`19.3.1`) and React DOM (`19.3.1`) remain at the versions used on `main`. The lockfile was updated with the package manifest.

## Notes for contributors

- For an internal link, import `route` from `@/routes.generated` and use a generated route name, for example `route("projects")` or `route("projects.$slug", { slug })`.
- When adding a page, run the route generator and use the generated name. For endpoints without a page, declare the name in `named-routes.config.mjs`.
- Shared components live in `src/components/ui/` and `src/components/shared/`. Keep the existing tokens in `src/app/globals.css` when changing styles.
- `nextjs-toploader` is configured in the root layout (`src/app/layout.tsx`), with its spinner hidden, a 2px height and `var(--primary)` as its colour.
- The submission form still says that submissions are not open yet.

## Verification

- `npm run typecheck`: passed.
- `npm run lint`: passed.
- All local test cases passed: `npm test -- --run` (20 test files, 186 tests).
- `npm run format:check`: reports a formatting difference only in `src/routes.generated.ts`.
- `npm run build`: could not complete because the environment could not fetch Geist from `fonts.googleapis.com`.
- Local Firefox headless screenshots at 320px were captured for the home and projects pages and checked for horizontal clipping. The home page screenshot in `.github/screenshots/home.png` was also updated for the README.
