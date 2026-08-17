# Acceptance Matrix

Use the matching surface and record actual observations. Do not accept “should work” from source reading.

## Verification modes

Choose one mode before implementation and let the newest explicit user instruction win.

### Full release

Use for publication of the generated page, handoff, high-confidence review, or when the user asks for QA evidence. Run the complete matrix below and bind evidence to the final source state.

### Owner review

Use when the user says they will inspect the page themselves or asks to skip detailed QA. Do not create screenshots, comparison sheets, reviewer passes, or repeated polish loops unless requested. Still run:

- project-native build, syntax, or lint checks for changed production files;
- one real-browser smoke on the changed route;
- one narrow viewport smoke only when responsive code changed;
- route load, required image load, console/page errors, and horizontal overflow checks;
- the exact interaction changed by the task.

Stop after the first green smoke. Report that detailed visual QA was intentionally omitted at the user's request.

## Product truth

- Recheck every volatile price, sale boundary, date, availability label, person, and external application URL against a primary source immediately before deployment.
- Display every currently sellable tier; do not hide a same-day expiring offer just because the next offer is already known.
- Use explicit timezone offsets in machine-readable datetimes and visible timezone labels for users.
- Keep a truthful no-JavaScript fallback.

## Responsive and CJK

Test normal rendering at 375, 768, and 1280 CSS pixels.

Test 200% root text at 375, 640, 768, and 1280 CSS pixels.

At each width verify:

- `document.documentElement.scrollWidth === window.innerWidth`;
- every flexible row remains inside the viewport;
- no clipped glyph, tofu, collision, sticky-header obstruction, or hidden CTA;
- no mid-word break, particle/ending/connective orphan, or one-syllable display line;
- currency value and `원` stay together;
- lazy images load after scrolling and have positive `naturalWidth`.

## Interaction

- Mobile navigation: click, Enter, Space, Escape, focus return, and link-close behavior.
- FAQ: click, Enter, and Space using native disclosure semantics.
- CTA: default, hover midpoint, settled, focus-visible, active, correct URL, `target`, and `rel="noopener"`.
- Time states: before start, exact start, before end, exact end, and after end.
- Organic motion, when present: rest, midpoint, settled, pointer return, interrupted input, coarse pointer, and reduced motion.
- Visible interactive targets are at least 44×44 CSS pixels.
- No console errors, page errors, failed required resources, or unexpected requests.

Capture motion frames from the same viewport, scroll position, and interaction sequence. Different page positions do not prove a transition.

## Visual integrity

- Compare full pages and key sections at all required widths.
- Confirm the opening is genuinely full-size and the below-fold composition actually follows the documented scan pattern.
- Confirm design fidelity by mechanism: whitespace, hierarchy, shape, rhythm, and motion geometry.
- Confirm original identity: no copied logo, proprietary copy, distinctive art, or rasterized page.
- Ensure state overlays never erase labels or cover content.

## Evidence integrity

- Record full commit SHA, source hashes, base URL, viewport, and capture time.
- Require every final artifact to postdate the latest rendered source.
- Recreate evidence after any source edit that can affect the claimed surface.
- Keep evidence out of the production commit unless the repository explicitly tracks it.

## Handoff

- Run project-native syntax, lint, build, and tests when present.
- For a static site, parse all changed HTML and syntax-check all changed JavaScript.
- Run Lighthouse mobile and desktop; for high-confidence release evidence, use three runs per profile and report every category rather than only the best run.
- When the user separately requests deployment, require all intended routes to return 200 and compare served HTML/CSS/JS with the final checkout.
- Repeat responsive, navigation, FAQ, image, pricing, and console smoke tests on the public URL only within that deployment request.
