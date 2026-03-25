# PROMPT C — TensorGrid Component

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/components/TensorGrid/TensorGrid.jsx`

## Files you may READ (import from) but NEVER modify

- `src/store/useStore.js` — Zustand store with `person`, `rows`
- `src/styles/tokens.css` — CSS custom properties

## Feature: The Tensor Grid (Hero Element)

### `src/components/TensorGrid/TensorGrid.jsx`

The 2x3 matrix display — the visual centerpiece of the entire app. This is the hero element and must be given visual weight and presence.

**Data model:**

The store's `rows` array contains objects like:
```js
{ id: '...', date: '2026-03-25', person: 'Numa', x: 3, y: 1, z: 5 }
{ id: '...', date: '2026-03-25', person: 'Friend', x: 2, y: 0, z: 4 }
```

At the top of the file, define person name constants:
```js
const PERSON_A = 'Numa'
const PERSON_B = 'Friend'
const FIELD_LABELS = { x: 'X', y: 'Y', z: 'Z' }
```

**Layout — a grid/table with this structure:**

```
         X     Y     Z    Total
Numa    [3]   [1]   [5]    9
Friend  [2]   [0]   [4]    6
Total    5     1     9    Σ 15
```

- Column headers: X, Y, Z, Total (use FIELD_LABELS)
- Row headers: person names
- Bottom row: column totals
- Bottom-right corner cell: grand total with "Σ" prefix

**Behavior:**

1. Read `rows` and `person` from the store.
2. Find the row for PERSON_A and PERSON_B in `rows`. If a person has no row yet, treat all counts as 0.
3. Compute row totals (sum of x+y+z per person).
4. Compute column totals (sum of each field across both people).
5. Compute grand total.
6. The current user's row (matching `person` from store) should be highlighted with the accent color.
7. Listen for `'count-pulse'` CustomEvent on `window`. When received, animate the cell corresponding to `detail.field` and the current `person` — apply a brief scale pulse (1 -> 1.15 -> 1 over 0.15s). Also pulse the row total and column total and grand total cells.
8. Whenever a cell's numeric value changes (compare with previous render via useRef), apply the same pulse animation.

**Visual design:**

- This is THE HERO — make it prominent and beautiful
- Container: full width, `var(--color-surface)` background, `var(--radius-lg)` border radius, `var(--shadow-md)` shadow, padding `var(--space-lg)`
- Use CSS Grid: `grid-template-columns: auto repeat(4, 1fr)`
- Cell height: 48px minimum, vertically centered content
- Count values: `var(--font-mono)`, font-size 1.5rem (large and readable), font-weight 700, `var(--color-text)`
- Column/row headers: `var(--font-sans)`, font-size 0.75rem, text-transform uppercase, letter-spacing 0.05em, `var(--color-text-muted)`
- Current user's row: background `var(--color-accent-soft)`, left border 3px solid `var(--color-accent)`
- Total cells: font-weight 600, slightly muted vs regular cells
- Grand total (Σ): `var(--color-accent)` color, font-weight 800
- Cell borders: subtle `1px solid var(--color-border)` between cells (use gap or border technique)
- Pulse animation keyframes:
  ```css
  @keyframes cell-pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
  ```
  Duration: `var(--transition-fast)` (0.15s)
- Zero values: display as "0" but in `var(--color-text-muted)` with lower opacity (0.4)
- All transitions use `var(--transition-base)`
- Responsive: on very narrow screens (< 360px), reduce font-size slightly
- Write all styles as a `<style>` tag or CSS-in-JS within the component file (no external CSS file)

## Design Language

- Clean, minimal, dark-mode-first
- Monospace font for all numbers and counts
- Large tap targets for mobile (min 48px height on interactive elements)
- Accent color: electric blue `#1a56db` light / `#6a9eff` dark
- Numbers animate briefly (0.15s scale pulse) when they increment
- Smooth transitions on all state changes (0.2s ease)
- No gradients. Flat surfaces. Subtle borders.
- The tensor grid is the hero element — give it visual weight

## Done

Run `npm run dev` and confirm no console errors before finishing.
