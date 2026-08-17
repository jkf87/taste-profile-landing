# Convert External

Convert external React, TypeScript, Tailwind, CSS module, styled-components, or component-library code into the profile's MUI conventions.

## Sequence

1. Inventory language, imports, styling, state, effects, assets, and interaction behavior.
2. Identify packages absent from `package.json`, project-specific paths, browser-only assumptions, and licensing constraints.
3. Map the unit to `src/data/uiTaxonomy.js` and search `src/generated/componentCatalog.json` for reusable parts.
4. Write a conversion map:
   - TypeScript types retained or translated according to the target project;
   - foreign layout utilities translated to MUI `sx` or styled primitives;
   - colors, type, spacing, radius, elevation, and motion translated to theme tokens;
   - external imports replaced by existing MUI or local components;
   - approved assets localized with provenance.
5. Keep native semantics and behavior. Preserve keyboard interaction, focus, validation, responsive states, and reduced motion.
6. Add a Storybook story with Controls for the converted public props.
7. Run `pnpm run sync`, `pnpm test`, `pnpm build`, and `pnpm build-storybook`.

## Dependency gate

Do not add a package for styling convenience. A new dependency requires a capability missing from MUI, the browser platform, and the current component assets, plus explicit approval.

Keep the external source untouched unless deletion is explicitly requested.
