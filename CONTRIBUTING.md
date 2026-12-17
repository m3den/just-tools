# Contributing

Thanks for helping make Just Tools useful. All additions go through a pull request.

If you are using a coding agent, point it at [`AGENTS.md`](./AGENTS.md) first.

## Before you start

- For a new external site or a new internal tool, open a PR with one focused change.
- Use an existing tag from `src/tools/tags.ts`. New tags are a maintainer decision.
- Run the full local check before requesting review:

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test:run
pnpm build
```

## Adding an external site

External sites are catalog entries that open in a new tab. They do not get an internal page.

1. Create `src/tools/external/<slug>.ts` default-exporting one entry with `kind: 'external'`, typed
   with `satisfies ExternalTool`.
2. Provide a unique `slug` matching the file name, a clear `title`, a one-sentence `description`,
   1–3 tags, and the canonical `https://` URL.
3. Use an existing Lucide icon. Add a few searchable `keywords` if the title is not self-explanatory.
4. Confirm the URL is stable, public, and points to the tool itself, not a marketing page.

One file per site means two external-site PRs never touch the same lines. The catalog sorts by title
at runtime.

CI rejects duplicate slugs, slugs that do not match their file name, unknown tags, missing required
fields, and non-HTTPS URLs.

## Adding an internal tool

1. Create `src/tools/<slug>/<ToolName>.tsx` with a default-exported component.
2. Use the shared primitives from `src/ui` and the panel helpers from `src/ui/tool-panel.tsx`.
3. Keep the tool fully client-side. No backend calls, accounts, or telemetry.
4. Create `src/tools/<slug>/tool.ts` default-exporting the metadata entry with `kind: 'internal'`,
   typed with `satisfies InternalTool`, and a `lazy(() => import('./<ToolName>'))` component. The
   `slug` must match the directory name.
5. Add tests for any non-trivial pure logic. Component tests are welcome but not mandatory.
6. Make sure every control has a label and the tool is usable with a keyboard.

## Tags

The controlled vocabulary lives in `src/tools/tags.ts`:

`json`, `text`, `encoding`, `web`, `generator`, `security`, `date`, `regex`, `diff`.

A tool should have 2–3 tags. Do not add near-duplicates such as `json-tools` or `format-json`.

## Accessibility

- Use semantic elements and visible labels.
- Keep focus states visible.
- Do not trap focus outside dialogs.
- Respect `prefers-reduced-motion`.
- Test the catalog and palette with the keyboard, not only the mouse.

## Pull request checklist

- [ ] The change is focused and described in the PR body.
- [ ] `pnpm typecheck` passes.
- [ ] `pnpm lint` passes.
- [ ] `pnpm format:check` passes.
- [ ] `pnpm test:run` passes.
- [ ] `pnpm build` passes.
- [ ] New external links use `https://` and existing tags.
- [ ] No analytics, tracking, or backend calls were added.

## License

By contributing, you agree that your contribution is licensed under the MIT License.
