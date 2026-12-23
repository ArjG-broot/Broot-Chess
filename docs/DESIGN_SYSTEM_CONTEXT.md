# BrootChess Design System Context

This document describes the shared visual foundation currently available to the
frontend. It is the reference for future page redesigns. Existing screens have
not been migrated wholesale; their Tailwind classes remain in place until they
are redesigned intentionally.

## Theme architecture

- The existing `UserContextProvider` in
  `frontend/src/context/userProvider.tsx` owns the single theme state.
- `theme === true` means light mode; `theme === false` means dark mode.
- The state initializes from `localStorage["theme"]`. New values are `"light"`
  and `"dark"`. The legacy values are also supported: `"false"` previously
  represented light mode, and `"true"` represented dark mode.
- A `useLayoutEffect` sets `data-theme="light"` or `data-theme="dark"` on
  `document.documentElement` and persists the active theme. This runs before
  the browser paints the committed UI.
- Existing theme controls in `Header2` and `Header3`
  (`frontend/src/components/header.tsx`) only update the shared state. They do
  not maintain a second persistence path.
- CSS variables are declared in `frontend/src/styles/theme.css`. Components
  can use them through the root theme marker without duplicating markup for
  light and dark modes.

## Color palette and CSS variables

The palette uses zinc neutrals only. Values map to the Tailwind zinc scale:

- `#09090b` zinc-950
- `#18181b` zinc-900
- `#27272a` zinc-800
- `#3f3f46` zinc-700
- `#52525b` zinc-600
- `#71717a` zinc-500
- `#a1a1aa` zinc-400
- `#d4d4d8` zinc-300
- `#e4e4e7` zinc-200
- `#f4f4f5` zinc-100
- `#fafafa` zinc-50
- White is used for the light surface.

Semantic color variables shared by both themes:

- Page and surfaces: `--background`, `--surface`, `--surface-secondary`,
  `--surface-elevated`
- Interaction states: `--surface-hover`, `--surface-selected`,
  `--selected-foreground`
- Text: `--foreground`, `--foreground-secondary`, `--foreground-muted`,
  `--foreground-subtle`
- Form and boundaries: `--border`, `--border-strong`, `--divider`,
  `--input-background`, `--focus-ring`
- Effects: `--overlay`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`

In the dark theme, page backgrounds and surfaces use zinc-950 through zinc-700;
text uses zinc-50 through zinc-500. The light theme reverses the contrast:
surfaces use white and zinc-100/50, text uses zinc-900 through zinc-400, and
borders use zinc-200/300.

Use semantic variables for new general UI styling rather than embedding zinc
hex values or theme-specific colors in component styles. Existing chessboard
piece-square themes and move/check indicators are game-specific behavior, not
general application surfaces.

## Typography, spacing, radius, and motion

Tokens live in `frontend/src/styles/theme.css`; global font defaults live in
`frontend/src/styles/typography.css`.

- Font families: `--font-family-sans` uses Lexend with system sans fallbacks;
  `--font-family-mono` uses a system monospace stack. Lexend is loaded from
  Google Fonts in `frontend/index.html`; Tailwind's `font-sans` utility also
  maps to Lexend. No package dependency is added.
- Font sizes: `--font-size-xs`, `--font-size-sm`, `--font-size-base`,
  `--font-size-lg`, `--font-size-xl`, `--font-size-2xl`, and
  `--font-size-3xl`.
- Font weights: `--font-weight-normal`, `--font-weight-medium`,
  `--font-weight-semibold`, and `--font-weight-bold`.
- Line heights: `--line-height-tight`, `--line-height-normal`, and
  `--line-height-relaxed`.
- Spacing: `--space-1`, `--space-2`, `--space-3`, `--space-4`, `--space-5`,
  `--space-6`, `--space-8`, `--space-10`, and `--space-12`.
- Radius: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`,
  `--radius-2xl`, and `--radius-full`.
- Motion: `--duration-fast`, `--duration-normal`, `--duration-slow`, and
  `--easing-standard`.

The typography file applies the primary sans font and makes form controls
inherit the page font. Continue using Tailwind spacing and responsive utilities
for layout; use spacing tokens in shared CSS patterns.

## Shared CSS classes

The optional reusable styles live in `frontend/src/styles/components.css`.
They are CSS classes, not React component replacements. Combine them with
Tailwind layout utilities as needed.

### Buttons

- Base: `.ui-button`
- Variants: `.ui-button--primary`, `.ui-button--secondary`,
  `.ui-button--outline`, `.ui-button--ghost`, `.ui-button--danger`
- Sizes: `.ui-button--sm`, `.ui-button--md`, `.ui-button--lg`
- Icon-only: add `.ui-button--icon` alongside a size and variant.

Use a real `<button>` element for actions. Disabled and keyboard focus states
are included; danger styling remains zinc-based rather than introducing a
separate red palette.

### Surfaces and controls

- Cards: `.ui-card`, optionally `.ui-card--elevated`
- Fields: `.ui-input` for standard inputs and `.ui-search` for search fields
- Tabs: `.ui-tabs` container and `.ui-tab` buttons. Mark selection with
  `aria-selected="true"` or `.is-active`.
- Badges: `.ui-badge`
- Dividers: `.ui-divider`
- Dropdown surfaces: `.ui-dropdown`; menu items/options can use
  `[role="menuitem"]` or `[role="option"]`.
- Modal surfaces: `.ui-modal-backdrop` and `.ui-modal`
- Tooltip: `.ui-tooltip` with a `data-tooltip` attribute.

## Existing component locations and adoption

- `Header`, `Header2`, and `Header3` are in
  `frontend/src/components/header.tsx`. `Header2` and `Header3` currently
  provide responsive mobile and desktop navigation.
- The chessboard and promotion dialog are in
  `frontend/src/components/gamePage-components/board.tsx`.
- Existing game dialogs include `DrawRequest` in
  `frontend/src/components/gamePage-components/drawReq.tsx` and
  `BoardAppreance` in
  `frontend/src/components/gamePage-components/boardAppreance.tsx`.
- Existing card-like surfaces are currently ordinary elements styled in
  components such as `GameHistory`, `GameRatings`, `Profile`, `RecentGame`,
  and `Stats`; there is not a shared React card component.
- Existing buttons and inputs are generally inline JSX/Tailwind markup; there
  is not a shared React button or field component.

When a screen is redesigned, adopt these classes where they fit and retain
existing component APIs and behavior. Extract a React component only when the
pattern is genuinely reused and the abstraction adds value. Do not bulk-replace
existing utility classes as part of unrelated work.

## Responsive and page-level conventions

- Continue using Tailwind responsive breakpoints (`sm`, `md`, `lg`, `xl`, and
  larger breakpoints where appropriate) for layout.
- Shared classes own reusable appearance; page/component styles should focus
  on layout and genuinely page-specific visuals.
- Keep chess gameplay, providers, routes, API calls, and WebSocket handling
  independent of visual refactors.
- Study each supplied reference against the existing screen and its component
  tree before changing markup. Preserve functionality and both theme modes.

## CSS organization

- `frontend/src/index.css` imports Tailwind and the shared style files, then
  retains existing global utilities and application animations.
- `frontend/src/styles/theme.css` defines themes and design tokens.
- `frontend/src/styles/typography.css` defines global font defaults.
- `frontend/src/styles/components.css` defines reusable UI classes.
- `frontend/src/App.css` remains an empty existing stylesheet; global foundation
  styles are loaded through `index.css`.
