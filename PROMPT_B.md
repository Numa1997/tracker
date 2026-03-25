# PROMPT B — Counter Components

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/components/Counter/CounterPanel.jsx`
- `src/components/Counter/CounterButton.jsx`

## Files you may READ (import from) but NEVER modify

- `src/store/useStore.js` — Zustand store with `person`, `rows`, `busy`, `setBusy`, `setRows`
- `src/lib/supabase.js` — `upsertCount(person, field, currentRows)`, `fetchCounts(date)`, `getToday()`
- `src/styles/tokens.css` — CSS custom properties

## Feature: Counter Panel

### `src/components/Counter/CounterPanel.jsx`

The main action panel with three large increment buttons.

**Behavior:**

1. At the top of the file, define label constants that the user can customize:
   ```js
   const LABELS = { x: 'X', y: 'Y', z: 'Z' }
   ```
2. Render three `<CounterButton>` components in a horizontal row, one for each field (x, y, z).
3. Pass to each CounterButton:
   - `field` — 'x', 'y', or 'z'
   - `label` — from LABELS
   - `onTap` — async handler that:
     a. Sets `setBusy(true)`
     b. Calls `upsertCount(person, field, rows)` from supabase.js
     c. Immediately re-fetches with `fetchCounts(getToday())` and calls `setRows`
     d. Dispatches a `CustomEvent` named `'count-pulse'` on `window` with `detail: { field }` so TensorGrid can animate the cell
     e. Sets `setBusy(false)` in a finally block
   - `disabled` — true when `busy` is true

### `src/components/Counter/CounterButton.jsx`

A single large tap button.

**Props:** `{ field, label, onTap, disabled }`

**Behavior:**

1. Renders a large button displaying `+{label}` (e.g., "+X").
2. On click/tap, calls `onTap()`.
3. When tapped, plays a brief scale-pulse animation (scale 1 -> 1.1 -> 1 over 0.15s).
4. When `disabled` is true, the button is visually dimmed and non-interactive.

**Visual design:**

- Buttons container: horizontal flex row, centered, gap `var(--space-md)`, padding `var(--space-lg)` vertical
- Each button: min-width 100px, height 64px (meets 48px tap target requirement)
- Background: `var(--color-surface)`
- Border: `1px solid var(--color-border)`
- Border radius: `var(--radius-md)`
- Font: `var(--font-mono)`, size 1.25rem, weight 700, `var(--color-text)`
- Hover state: background `var(--color-accent-soft)`, border-color `var(--color-accent)`
- Active state: `transform: scale(0.96)`
- Disabled state: `opacity: 0.5`, `pointer-events: none`
- Pulse animation on tap: CSS keyframes `@keyframes pulse { 0% { transform: scale(1) } 50% { transform: scale(1.1) } 100% { transform: scale(1) } }` — duration `var(--transition-fast)`
- All transitions use `var(--transition-base)`
- Write all styles as a `<style>` tag or CSS-in-JS within the component files (no external CSS file)

## Design Language

- Clean, minimal, dark-mode-first
- Monospace font for all numbers and counts
- Large tap targets for mobile (min 48px height on interactive elements)
- Accent color: electric blue `#1a56db` light / `#6a9eff` dark
- Numbers animate briefly (0.15s scale pulse) when they increment
- Smooth transitions on all state changes (0.2s ease)
- No gradients. Flat surfaces. Subtle borders.

## Done

Run `npm run dev` and confirm no console errors before finishing.
