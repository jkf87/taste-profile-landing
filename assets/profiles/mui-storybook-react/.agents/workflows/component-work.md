# Component Work

Use this workflow whenever a component source or Storybook story is created, changed, moved, or removed.

## Sequence

1. Read `src/generated/componentCatalog.json` and `src/data/uiTaxonomy.js`.
2. Match the requested intent to a taxonomy category and inspect nearby components.
3. Choose `reuse`, `extend`, `create`, or `remove`. Record the choice in the task design contract.
4. Follow the MUI theme tokens in `src/styles/themes/default.js`; keep raw values inside theme or local one-off geometry.
5. Implement semantic markup, keyboard behavior, focus-visible, disabled/loading/error states, responsive reflow, and reduced motion when relevant.
6. Add or update a colocated `*.stories.jsx` file. Expose meaningful props through args and Controls. Include a narrow-width story for responsive components.
7. Run `pnpm run sync` so the component catalog, story mapping, and rule graph match the filesystem.
8. Run `pnpm test`, `pnpm build`, and `pnpm build-storybook`.

## Story contract

- Use stable FPO data and project-owned placeholders.
- Keep stories deterministic and free of network requirements.
- Prefer named states such as `Default`, `Disabled`, `Loading`, `Error`, `KeyboardFocus`, and `Narrow`.
- Keep accessibility findings visible in the panel. Promote `a11y.test` from `todo` to `error` when the adopted component set has cleared its baseline findings.

## Completion

A component change is complete when source, story, generated catalog, and relevant tests describe the same public behavior.
