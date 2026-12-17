# AGENTS.md

Operating instructions for coding agents working on Just Tools.

Just Tools is a static, client-only React catalog. Every tool runs in the browser; there is no
backend, account system, analytics, or server-side processing.

## Read before editing

- `README.md` — architecture, commands, deployment.
- `CONTRIBUTING.md` — PR contract and review checklist.
- `src/tools/registry.ts` — discovers catalog entries from per-tool files (`src/tools/<slug>/tool.ts`
  and `src/tools/external/<slug>.ts`). Do not add entries to this file.
- `src/tools/tags.ts` — the controlled tag vocabulary.
- `src/tools/types.ts` — `Tool`, `InternalTool`, and `ExternalTool` shapes.

## Non-negotiables

- Make one focused change per PR. Do not mix a new tool with unrelated refactors.
- Write UI copy and tool metadata in English.
- Keep tools fully client-side. No `fetch`, API routes, accounts, cookies, telemetry, or analytics.
- Use the controlled tags from `src/tools/tags.ts`. Never invent a tag in a tool entry.
- Add a catalog entry as a new tool file: `src/tools/<slug>/tool.ts` for an internal tool or
  `src/tools/external/<slug>.ts` for an external site. Keep `slug` equal to the directory or file
  name.
- Put reusable UI in `src/ui`. Do not create a second component layer.
- Internal tools are lazy-loaded. Every internal tool needs a `lazy(() => import(...))` boundary.
- External links use `kind: 'external'`, a canonical `https://` URL, and no component or route.
- Do not add a top-level route for a tool. The `/tools/:slug` route is generated from the registry.
- Add a dependency only when the platform APIs cannot do the job. Explain why in the PR.
- Keep the existing accessibility baseline: labeled controls, keyboard operation, visible focus, and
  `role="alert"` for errors.
- The only persisted preference is the theme key in `localStorage`. Do not add other storage.

## Checks

Run from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test:run
pnpm build
```

Definition of done: all six commands pass. For UI work, also open the page with `pnpm dev` and
exercise the new flow with the keyboard. Check both light and dark themes.

## Add an external site

1. Create `src/tools/external/<slug>.ts` default-exporting one `kind: 'external'` entry typed with
   `satisfies ExternalTool`.
2. Provide a unique kebab-case `slug` matching the file name, a clear `title`, a one-sentence
   `description`, 1–3 existing tags, an existing Lucide icon, and the canonical `https://` URL.
3. Add 2–4 searchable `keywords` when the title is not self-explanatory.
4. Check that the slug and URL are not already used.
5. Run the checks above.

Done when the entry appears in the catalog and palette, opens in a new tab, and CI is green. There is
no detail page for an external site.

## Add an internal tool

1. Create `src/tools/<slug>/<ToolName>.tsx` with a default-exported React component.
2. Build the UI with `src/ui` primitives and the helpers from `src/ui/tool-panel.tsx`:
   `ToolPanel`, `ToolField`, `ToolActions`, `ToolError`, `Textarea`, `Input`, `Button`, `CopyButton`.
3. Keep non-trivial logic in a pure function or a separate `logic.ts` so it can be tested.
4. Create `src/tools/<slug>/tool.ts` default-exporting one `kind: 'internal'` entry typed with
   `satisfies InternalTool`, with the `slug` matching the directory and a `lazy(() => import('./...'))`
   component.
5. Use 2–3 existing tags and 2–4 searchable `keywords`.
6. Add a Vitest test for the core behavior or a regression you just fixed.
7. Run the checks above and open `/tools/<slug>` directly.

Done when the route loads its own lazy chunk, all controls work with the keyboard, errors are
visible, and the checks are green.

## UI conventions

- Use the existing color tokens and `cn()`; do not introduce raw hex colors.
- Use `ToolField` with `htmlFor` and an `id` for every input.
- Use `ToolError` for validation and runtime errors.
- Use `CopyButton` for copyable output.
- Give tool buttons `type="button"`.
- Keep tool state local to the tool. Do not add a global store for one utility.
- Prefer native inputs, selects, and textareas. Add a shared primitive only when a second tool needs it.
- The tool page already provides the back link, title, description, tags, Suspense fallback, and
  error boundary. Do not duplicate that shell inside a tool.

## Testing

- Use Vitest and Testing Library. Colocate tests with the code under test.
- Test behavior and user-visible outcomes, not implementation details.
- The registry tests validate unique slugs, slugs matching their directory or file name, known tags,
  eight internal tools, and secure, unique external URLs.
- Add a regression test at the same seam as the bug. Do not rely on snapshots for interactive UI.

## Common traps

- An unknown tag is a TypeScript error. Add a tag only through a maintainer decision in
  `src/tools/tags.ts`.
- A missing `lazy()` import pulls the tool into the initial bundle and defeats code splitting.
- A duplicate slug fails the registry test. A slug that differs from its directory or file name fails
  the registry test. A duplicate external URL is a review failure.
- A new top-level route bypasses the registry and breaks the catalog/palette contract.
- A network request or analytics snippet violates the product boundary.
- A tool with no label, keyboard path, or error state is not ready.

## Git and PRs

- Keep the diff focused and do not commit generated `dist/` or `node_modules`.
- Use the PR template and complete its checklist.
- Do not commit unless the task explicitly asks for a commit.
- If a check fails, fix the cause; do not weaken or skip the check.
