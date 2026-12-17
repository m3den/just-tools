# Just Tools

A fast, keyboard-first catalog of small utilities that run entirely in your browser.

**Nothing personal. Just useful tools.**

## Stack

- React 19 + TypeScript + Vite
- React Router
- Tailwind CSS + Radix primitives + CVA
- Fuse.js for metadata search
- Vitest + Testing Library

## Getting started

```bash
pnpm install
pnpm dev
```

The app runs at `http://localhost:5173`.

## Scripts

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the Vite dev server           |
| `pnpm build`        | Typecheck and build for production  |
| `pnpm preview`      | Preview the production build        |
| `pnpm typecheck`    | Run TypeScript checks               |
| `pnpm lint`         | Run ESLint                          |
| `pnpm format`       | Format the repository with Prettier |
| `pnpm format:check` | Verify formatting without writing   |
| `pnpm test`         | Run Vitest in watch mode            |
| `pnpm test:run`     | Run Vitest once                     |

## Project structure

```text
src/
  app/        App shell, routing, header, footer, error boundaries
  ui/         Shared UI primitives and tool layout helpers
  features/   Catalog, search palette, theme
  tools/      Typed registry, tag vocabulary, and tool implementations
  lib/        Search index, clipboard hook, class-name helper
```

## Adding a tool

Internal tools live in `src/tools/<slug>/` and export a React component as the default export.
Add one entry to `src/tools/registry.ts` with `kind: 'internal'`, metadata, tags, an icon, and a
`lazy()` import. The catalog, routes, and command palette all read from that registry.

External links use `kind: 'external'` and a `url` instead of a component. They appear in the catalog
and palette, open in a new tab, and never get an internal route.

Tags come from the controlled vocabulary in `src/tools/tags.ts`. Do not invent tags in a tool entry.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full PR contract.

## Search

The registry is converted into a small in-memory Fuse.js index. Fields are weighted in this order:
title, tag labels, tag aliases, description, keywords. Search is metadata-only; tool contents are
never indexed. `searchTools()` is the seam to replace Fuse.js if the catalog grows much larger.

The command palette opens with `Ctrl/Cmd K` or `/`. The slash shortcut is a fallback for browsers
and keyboard layouts where Chrome reserves `Ctrl+K` for the address bar. It is ignored while focus
is inside an input, textarea, select, or contenteditable element.

## Deployment

The project is deployed to Cloudflare Workers as an assets-only Worker with the `cf` CLI:

- Build command: `pnpm build`
- Output directory: `dist`
- Deploy command: `cf deploy ./dist` (the Worker name comes from `package.json`)
- SPA deep links: `public/_redirects` rewrites `/tools/*` to the app shell; other unknown paths
  return a 404 from Cloudflare, while invalid tool slugs render the app's `NotFoundPage`

## Contributing

External tools and internal utilities are added through pull requests. Read
[CONTRIBUTING.md](./CONTRIBUTING.md) first. Coding agents should start with
[AGENTS.md](./AGENTS.md).

## License

[MIT](./LICENSE)
