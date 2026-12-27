---
name: frontend-design
description: Create or revise this project’s frontend UI using DESIGN.md and shared design tokens, then validate actual desktop and mobile rendering with screenshots. Apply before changing pages, CSS, responsive layouts, or frontend components in the team tactics app.
---

# Frontend Design

## Read before editing

Locate the nearest project root containing `DESIGN.md`; in this checkout it is three levels above this skill directory. Read that guide and `design-tokens.json` before changing the interface. Follow project-specific rules rather than combining components or dimensions from several design systems.

Use `styles/app.css` and `styles/board.css` as the stylesheet sources. Change shared values in `design-tokens.json`, not `styles/design-tokens.css` or the generated inline CSS. Run `node scripts/build-styles.cjs` from the project root to update the portable HTML.

## Preserve the product

Keep the one-file HTML delivery, Japanese content, player colors and positions, GIF/video bytes, native scene dropdown, single-scroll navigation, image aspect-ratio reservation, board controls, keyboard actions, search and editing behavior. A visual change does not authorize a tactical change or a new framework.

## Validate the result

Run `node scripts/check-design.cjs` and relevant existing behavior checks. Start a local preview and inspect actual PC, mobile and tablet views using the available browser. Capture desktop and mobile screenshots and inspect alignment, spacing, hierarchy, clipping, controls, and horizontal overflow. Include long titles, TBD, media and the editable board. Check breakpoint edges, keyboard focus and scene changes. Fix observed defects and capture the affected views again.

Record tested sizes, routes, screenshot paths, findings and any verification limit. Do not substitute simulated DOM tests for visual acceptance. If actual browser access fails, report the visual review as incomplete rather than silently passing it. Reset temporary viewport overrides and stop the owned preview server afterward.

Do not publish or change external services merely because this skill was loaded; follow the user’s current authorization and project publishing instructions.
