# Stable Layout

Use this workflow for pages, sections, dashboards, forms, heroes, and responsive structural changes.

## Sequence

1. Choose the space model: fluid, fixed, or hybrid.
2. Match content intent to the layout group in `src/data/uiTaxonomy.js`.
3. Define every region as fixed, intrinsic, or flexible.
4. Decide narrow-screen behavior: stack, reorder, or structural reflow. Preserve meaningful DOM and focus order.
5. Reserve media and asynchronous content space with dimensions, `aspect-ratio`, or a truthful minimum size.
6. Use `minmax(0, 1fr)`, `min-width: 0`, intrinsic sizing, and bounded readable measures.
7. Keep z-index on the MUI theme scale and create stacking contexts deliberately.
8. Add Storybook desktop and narrow stories, then verify 200% text and horizontal overflow.

## Stability checklist

- flexible children can shrink;
- long text, URLs, and media cannot push the viewport;
- loading content does not create avoidable layout shift;
- intended negative space is named in the design contract;
- reflow retains semantic reading and keyboard order;
- sticky and fixed regions do not cover focused controls.
