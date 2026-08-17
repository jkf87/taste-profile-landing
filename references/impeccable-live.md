# Impeccable Live Integration

Use this reference only while Impeccable Live is explicitly requested or already active. The core landing-page workflow does not require Impeccable. When the installed runtime returns event payload `_instructions`, those instructions override this summary for the leased event.

## Session contract

1. If the runtime is installed, boot Live from the app root and open the actual app URL, never the helper server URL. If it is unavailable, continue with direct source editing.
2. In Codex, run the one-shot poll in a yielded foreground session and keep servicing it. Do not leave a poll unread or ask the user to repeat a browser request in chat.
3. Dispatch one event, send its required reply exactly once, then poll again immediately. Continue until `exit` or an explicit stop request.
4. Recover interruptions from `live-status.mjs` or `live-resume.mjs`. Do not guess state or ask for another click while a journaled session is active.

## Authority and scope

Use this order for the current decision:

1. newest explicit chat instruction;
2. current Live Steer or selected-element prompt;
3. accepted variant and parameter values;
4. route `DESIGN-<route>.md`;
5. `PRODUCT.md` and verified product facts;
6. older previews and stored taste defaults.

Generate changes only the selected element. Steer changes only the named page concern. Preserve product facts, application links, adjacent components, and unrelated routes unless the instruction explicitly includes them.

## Event handling

| Event | Required action |
|---|---|
| `generate` | Reuse the scaffold when supplied, produce distinct on-brand variants, reply `done`, then poll. Use the overlay as the preview channel. |
| `steer` | Apply the page-level request, reply `steer_done` once, then poll. Do not send a pickup acknowledgement. |
| `accept` | Respect the helper result. If carbonized, move accepted CSS into the owning stylesheet, bake selected parameters, unwrap semantic markup, remove all Live markers, run `live-complete.mjs`, then poll. |
| `discard` | Accept the helper cleanup result and poll. |
| `manual_edit_apply` | The user already clicked Apply. Edit current source, reply once with canonical JSON containing `status`, `appliedEntryIds`, `failed`, `files`, and `notes`, then poll. |
| `variant_mount_failed` | Fix the published variant files, reply with the corrected file, then poll. |
| `prefetch` | Read the route source and poll without replying. |
| `exit` | Stop the helper and remove injected scripts and leftover variant/carbonize markers. |

## Manual edit and repair rules

- Work from current source when `repair` is present. Never roll files back yourself.
- Compare the staged operation with accepted source before editing. If the intent is already present, retain it and add only the source representation required for truthful validation.
- Structured markup can split visible text across elements. Keep the staged text recoverable in an appropriate semantic source or accessible group label when that label truthfully names the group. Do not add hidden duplicate copy solely to satisfy string matching.
- Return `partial` or `error` with a precise failed entry when faithful application is impossible. Do not claim `done` and leave the browser waiting on failed verification.

## Verification budget

- Before acceptance, rely on the Live overlay and avoid separate screenshot or re-render loops.
- After acceptance, run the verification mode selected in `acceptance.md` against the permanent source.
- For Owner review mode, run the build or syntax check plus one browser smoke of the changed route. Add one narrow viewport only when responsive code changed. Check route load, required images, console/page errors, and horizontal overflow. Do not create screenshot evidence unless requested.
- For Full release mode, run the complete acceptance matrix after permanent cleanup.
