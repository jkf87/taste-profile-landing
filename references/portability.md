# Portability and Dependency Policy

The skill adapts to the repository in front of it. It does not bring a starter project with it.

## Zero required runtime dependencies

The package contains Markdown instructions, templates, and Python standard-library scripts. It requires no npm install, Python package, UI framework, Storybook instance, MCP server, image model CLI, or browser extension.

Optional capabilities may improve the workflow:

- web browsing for fresh source verification;
- image generation for atmosphere assets;
- browser automation for repeatable smoke checks;
- Taste MCP for a live profile;
- Impeccable Live for selected-element steering.
- the bundled MUI + Storybook profile for a new React component workshop.

When an optional capability is absent, follow the documented fallback and continue.

## Native-stack rule

Before writing production code, inspect:

- package manifest and lockfile;
- framework and route convention;
- styling convention and token source;
- existing primitives, components, and icons;
- build, lint, test, and preview commands;
- repository instructions and dirty files.

Reuse what is already present. A new dependency needs a product capability that the current stack cannot reasonably provide and explicit user approval.

## External snippet conversion

For pasted or referenced code:

1. list language, styling, imports, assets, state, and interaction behavior;
2. identify unavailable packages and project-specific assumptions;
3. map semantics and behavior to the native stack;
4. replace foreign tokens with the route contract's semantic tokens;
5. localize approved assets and preserve licenses when required;
6. verify the result on the target route;
7. keep the original input untouched unless deletion is explicitly requested.

Do not preserve an implementation detail merely because it appeared in the reference.

## Fallback matrix

| Missing capability | Continue with |
|---|---|
| Taste MCP | User screenshots, ranked choices, written preferences, bundled baseline |
| Image generator | CSS geometry, existing project assets, intentional placeholder |
| Impeccable Live | Direct source edit using the same design contract |
| Browser automation | Manually opened local page and documented observations |
| Storybook | Existing app route or smallest native preview surface |
| Framework-specific audit | Project-native build plus the acceptance checklist |
| MUI + Storybook profile | Native project stack and the core workflow |

## Prohibited coupling

- absolute paths to another repository;
- imports from this skill into production code;
- copied third-party components or theme packages without an explicit compatible license;
- required calls to named external skills;
- hidden network access from bundled scripts;
- generated interfaces stored as screenshots.
