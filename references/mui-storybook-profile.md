# MUI + Storybook Optional Profile

Load this reference only when the user selects MUI, Storybook, the component workshop, the taxonomy assets, or the React starter template.

## Included surface

The bundled template at `assets/profiles/mui-storybook-react` contains:

- React 19 and Vite application shell;
- MUI 7 custom theme with semantic palette, typography, spacing, shape, shadow, breakpoints, transitions, z-index, and component overrides;
- 52 independently authored component source files across action, input, display, layout, navigation, feedback, and media;
- 57 Storybook story files with Controls and Docs;
- Storybook accessibility panel and Vitest browser integration;
- 207 independently authored taxonomy entries across nine decision groups;
- `component-work`, `convert-external`, and `stable-layout` workflow documents;
- generated component inventory, story mapping, rule graph, and Storybook overview pages;
- a component source generator for reproducible workshop assets;
- contract and generator-boundary tests, synchronized outputs, interactive story assertions, production build, and Storybook static build commands.

## Choose the integration mode

### Empty project

Run the root installer:

```bash
python3 scripts/install_profile.py mui-storybook --target /absolute/path/to/project
```

The installer accepts a new or empty non-symlink directory, stages the complete copy beside it, and atomically publishes the result. Continue in the target:

```bash
pnpm install
pnpm run sync
pnpm check
pnpm dev
pnpm storybook
```

### Existing React project

Do not run the installer into a populated root. Inspect the target and move only the selected resources:

1. merge theme tokens and component overrides into the existing theme source;
2. copy chosen components with their colocated stories;
3. translate aliases and imports to the target convention;
4. copy taxonomy data only when the workflow will consume it;
5. adapt `.agents/workflows`, `.agents/rules`, and the sync scripts to current paths;
6. merge Storybook addons and Vitest projects into existing configuration;
7. run the target project's package manager and complete build matrix.

## Commands

| Command | Result |
|---|---|
| `pnpm run generate:components` | Refresh the 52 managed MUI component/story pairs and their manifest while preserving custom files |
| `pnpm run sync` | Regenerate component catalog, story mapping, rule graph, and `docs/COMPONENTS.md` |
| `pnpm verify:profile` | Enforce 50+ components, 50+ stories, 207+ taxonomy items, and workflow presence |
| `pnpm test` | Run unit contract tests |
| `pnpm test:stories` | Render every story in Chromium through Vitest |
| `pnpm build` | Build the React application |
| `pnpm build-storybook` | Build the component workshop |
| `pnpm check` | Run synchronization, profile verification, unit and story tests, app build, and Storybook build |

## Accessibility policy

The addon panel is active for every story. General workshop stories report findings in `todo` mode. `Accessibility/Gate` overrides that setting to `error`, so its axe result is a blocking part of both `pnpm test:stories` and `pnpm check`.

## Dependency boundary

The core skill requires none of these packages. Dependencies live inside the selected template and are installed only in its target project. pnpm build permission is limited to `esbuild` in `pnpm-workspace.yaml`.
