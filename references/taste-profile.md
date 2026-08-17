# Personal Taste Baseline

Use this as a default constraint set, not as an immutable template. New direct feedback outranks it.

## Core profile

- Minimal, clean, modern, and understated.
- Darker palette leaning cool rather than warm.
- Low contrast with clear legibility; avoid harsh black/white unless needed for focus or conversion.
- Light typography, generous line-height, spacious composition, and substantial negative space.
- Rounded, approachable geometry.
- Flat depth model: tonal layers and fine rules instead of shadows.
- Slightly subtle rather than bold, moderately minimal, and slightly serious rather than playful.

## Learned composition preferences

- Open with a full-viewport statement or visual field.
- Use an F-pattern after the first fold: stable left rail, strong top strokes, descending detail.
- Prefer editorial rows, rails, bands, and measurements over card grids.
- Allow one distinctive live visual system, but keep the rest of the page quiet.
- Make mobile a deliberate single-column reading order, not a squeezed desktop grid.

## Learned selection mapping

The user previously selected separate qualities from different directions:

- candidate 4 for color;
- candidate 6 for overall atmosphere, but not its buttons;
- candidate 1 for layout;
- full-size opening followed by an F-pattern.

Preserve these as independent signals when relevant.

## Controls and motion

- Use rounded rectangles rather than generic pills.
- Keep labels explicit; arrows or markers may shift slightly to communicate interaction.
- Avoid shiny CTA wipes, glow, glass, excessive blur, and ornamental micro-animation.
- Prefer one-time entrance, structural transition, or live-organism deformation that visibly settles.
- Under reduced motion, render the complete stable state immediately.

## Korean copy voice

- Write the claim directly in short conversational sentences.
- Avoid rhetorical contrast templates such as `A가 아니라 B`, `A보다 B`, `A를 넘어 B`, and `단순한 A가 아닌 B` unless the user supplies that exact wording.
- Do not manufacture an inferior first clause merely to make the second clause sound stronger.
- Preserve exact facts, labels, prices, dates, names, and user-provided wording. When a named Korean voice skill is available, follow it and let newer direct feedback override this baseline.

## Default exclusions

- Purple AI gradients, glassmorphism, glow, deep shadows, floating card walls, emoji icons, marquee decoration, cursor followers, and ambient loops.
- Reference logos, copied wording, copied distinctive artwork, and screenshot-based interfaces.
- Arbitrary display line breaks that strand Korean particles or single syllables.

## Baseline token direction

Use semantic tokens and tune them to the current content. A known-good starting region is:

- canvas near `#0f1218`;
- surfaces near `#141923` and `#19202b`;
- primary text near `#e7ebf2`;
- muted text near `#7f8998` to `#a8b0bd`;
- rules near `#28313d` to `#394555`;
- quiet cool accent near `#91a6ce`.

These values are a starting region, not mandatory literals. Maintain WCAG-readable contrast for actual text and controls.
