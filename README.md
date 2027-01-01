# Open Source Discovery Platform

An open source platform where maintainers list projects that need help, and developers find projects and beginner-friendly issues to contribute to.

![Screenshot of the current Open Source Discovery Platform home page](.github/screenshots/home.png)

**Live site:** https://open-source-discovery-platform.vercel.app

## Why this exists

Smaller open source projects often struggle to get noticed. The big, popular projects take most of the attention, even when a smaller one would welcome help far more. At the same time, people who want to start contributing often don't know where to begin. This platform brings the two together, so smaller projects find contributors and newcomers find somewhere friendly to start.

## Features

- **Project discovery** with search and filters for language, topic and the kind of help needed
- **Latest good first issues** on the home page: the newest beginner issues from the listed projects that nobody is assigned to yet
- **A first pull request guide** at `/first-pr` for people new to open source
- **Project submissions** at `/projects/submit`, with listing guidance and a preview of the submission form
- **Light and dark themes**, responsive navigation, project pages and an RSS feed
- **A themed navigation progress bar** while routes load

## Colour contrast

Theme colour pairs are calculated using WCAG relative sRGB luminance. Ratios are shown to two decimal places.

| Pair                              | Light theme | Dark theme | Minimum |
| --------------------------------- | ----------: | ---------: | ------: |
| Main text on page background      |     17.13:1 |    14.48:1 |   4.5:1 |
| Secondary text on page/card       |      7.24:1 |     5.71:1 |   4.5:1 |
| Link on page/card                 |      6.41:1 |     5.75:1 |   4.5:1 |
| Primary button text on fill       |      5.47:1 |     9.59:1 |   4.5:1 |
| Focus colour on page background   |      3.91:1 |     8.33:1 |     3:1 |
| Surface text on `--surface`       |     14.63:1 |    14.63:1 |   4.5:1 |
| `--surface-accent` on `--surface` |      7.86:1 |     7.86:1 |   4.5:1 |
| Surface border against surface    |      5.71:1 |     3.07:1 |     3:1 |
| Filter control border on field    |      4.76:1 |     6.96:1 |     3:1 |

The footer keeps its theme illustration over the page background by design. Its links use theme foreground and link colours; the table reports the solid token pairs above.

See all [open issues](https://github.com/hannahro15/open-source-discovery-platform/issues) for the full plan.

## Tech stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn components with Base UI
- Named routes with `@triooo/named-routes`
- Navigation progress with `nextjs-toploader`
- Vitest
- Playwright
- GitHub Actions
- Vercel

## Run it locally

You need [Node.js](https://nodejs.org/) 22.22.2 or later (24 recommended).

```
git clone https://github.com/hannahro15/open-source-discovery-platform.git
cd open-source-discovery-platform
npm install
npm run dev
```

Then open http://localhost:3000. For the full steps, including forking and common problems, see [Local setup](CONTRIBUTING.md#local-setup) in the contributing guide.

## Contributing

Contributions are welcome, and first-time contributors especially so.

1. Read the [contributing guide](CONTRIBUTING.md).
2. Pick an issue labelled [`good first issue`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or [`help wanted`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22help+wanted%22), or join a discussion on an issue labelled [`needs decision`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22needs+decision%22).
3. Comment on the issue to say you'd like to work on it, and I'll assign it to you.
4. Wait until you're assigned before you start work or open a pull request. If there's no pull request within 2 weeks, I'll unassign it.
5. Open a pull request that links to the issue (for example `Closes #12`).

As the maintainer, I'll respond to and assign issues as soon as I can, but response times vary.

Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Notes for contributors

- Use `route` from `@/routes.generated` for internal links and route URLs. For a new page, regenerate the route module with `npm exec --package=@triooo/named-routes -- named-routes generate`; do not edit `src/routes.generated.ts` by hand. Endpoints without a page are declared in `named-routes.config.mjs`.
- Shared UI wrappers live in `src/components/ui/` and `src/components/shared/`. Keep their colours aligned with the design tokens in `src/app/globals.css`.
- `/new-to-open-source` and `/submit-project` permanently redirect to `/first-pr` and `/projects/submit`, respectively.
- See [CHANGES.md](CHANGES.md) for the current branch changes compared with `main`, including dependency updates.

## Contributors

Thank you to everyone who has helped build this site, including people who reported bugs, shared ideas or reviewed pull requests. See [CONTRIBUTORS.md](CONTRIBUTORS.md) for the full list, or the [GitHub contributors graph](https://github.com/hannahro15/open-source-discovery-platform/graphs/contributors).

## License

This project is licensed under the [MIT License](LICENSE).
