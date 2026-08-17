# Core Workflow

This reference packages the strongest reusable parts of the original starter-kit workflow into a framework-neutral process.

## Contract chain

Use one traceable chain:

`product truth → user journey → visual direction → route contract → components → runtime observation`

Each downstream decision should name its upstream reason. Keep the chain in the route design document instead of a framework-specific registry.

## Product framing

Before visual work, record:

- target user and decision they need to make;
- one primary conversion or completion action;
- exact facts and primary sources;
- existing routes and shared UI that must remain intact;
- technical and accessibility constraints;
- evidence missing from the request.

Do not invent proof, testimonials, metrics, availability, or outcomes.

## Journey and information architecture

Write the smallest useful sequence from entry to completion. For a marketing route, this commonly covers:

1. identify the offer;
2. understand the value and fit;
3. inspect proof or curriculum;
4. compare terms;
5. act through the real CTA.

Map every section to one step. Remove sections without a clear job.

## Visual direction

Record source priority and extract mechanisms. Describe:

- dominant canvas and contrast structure;
- typographic hierarchy and line length;
- spacing rhythm and density changes;
- layout archetype and reflow behavior;
- surface, border, radius, and elevation grammar;
- control shapes and feedback states;
- one signature visual behavior;
- explicit exclusions.

Use original identity and content. References guide decisions and do not become page assets.

## Component inventory

Inspect the project before adding code. Classify each required unit:

| Decision | Meaning |
|---|---|
| Reuse | Existing semantics and states already fit |
| Extend | Existing component needs a narrow additional variant |
| Create | No suitable component exists |
| Remove | A planned unit has no job in the journey |

Prefer a small set of strong primitives. Keep page-only compositions close to the route until a second consumer proves reuse.

## Stable layout decisions

Choose the space model before naming a trendy page pattern.

- Fluid: content should expand and fill available space.
- Fixed: readable measure or alignment needs firm bounds.
- Hybrid: fixed or intrinsic rails support a flexible main region.

For every region, document width policy, minimum size, overflow behavior, and narrow-screen order. Reserve media dimensions. Use intrinsic CSS sizing. Treat intentional whitespace as a named decision.

## Interaction boundary

Every interactive unit needs:

- rest, hover when applicable, focus-visible, active, disabled when applicable;
- loading, empty, error, and success when data is involved;
- keyboard operation and focus destination;
- reduced-motion behavior;
- interruption and return behavior for longer motion.

Motion communicates state or structure. Decorative motion gets a strict budget and must settle.

## Final trace

Before handoff, confirm:

- every rendered fact exists in the ledger;
- every major visual choice exists in the contract;
- every new component has a consumer;
- every generated asset has provenance;
- every changed interaction was observed in the selected acceptance mode.
