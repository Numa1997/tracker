# PROMPT F — Global Styles

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/styles/global.css`

## Files you may READ (import from) but NEVER modify

- `src/styles/tokens.css` — CSS custom properties (colors, spacing, radii, fonts, transitions, shadows)
- `src/App.jsx` — to understand the class names used in the layout

## Feature: Global Stylesheet

### `src/styles/global.css`

The base stylesheet that resets browser defaults and provides shared utility classes used across all components.

**Must include:**

1. **Import tokens:** `@import './tokens.css';` at the top.

2. **CSS Reset:**
   - `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`
   - Remove default list styles, anchor underlines
   - `img, svg { display: block; max-width: 100%; }`

3. **Body styles:**
   - `font-family: var(--font-sans)`
   - `background: var(--color-bg)`
   - `color: var(--color-text)`
   - `line-height: 1.5`
   - `-webkit-font-smoothing: antialiased`
   - `min-height: 100vh`

4. **App container (`.app`):**
   - `min-height: 100vh`
   - `display: flex; flex-direction: column`

5. **Main view layout (`.main-view`):**
   - `max-width: 480px` (mobile-first, centered)
   - `margin: 0 auto`
   - `width: 100%`
   - `padding: var(--space-md)`
   - `display: flex; flex-direction: column`
   - `gap: var(--space-md)`

6. **Top bar (`.top-bar`):**
   - `display: flex; justify-content: space-between; align-items: center`
   - `padding: var(--space-sm) 0`
   - `.top-bar__title`: `var(--font-mono)`, font-weight 800, font-size 1.25rem, `var(--color-text)`, letter-spacing -0.02em
   - `.top-bar__meta`: flex column, align-items end, gap 2px
   - `.top-bar__person`: `var(--font-sans)`, font-size 0.85rem, `var(--color-accent)`, font-weight 600
   - `.top-bar__sync`: `var(--font-mono)`, font-size 0.65rem, `var(--color-text-muted)`

7. **Section spacing:**
   - `.main-view__hero`, `.main-view__actions`, `.main-view__history`, `.main-view__charts` — no extra styles needed beyond the flex gap, but define them as empty rules for future use

8. **Card class (`.card`):**
   - `background: var(--color-surface)`
   - `border: 1px solid var(--color-border)`
   - `border-radius: var(--radius-lg)`
   - `padding: var(--space-lg)`
   - `box-shadow: var(--shadow-sm)`

9. **Button base (`.btn`):**
   - `display: inline-flex; align-items: center; justify-content: center`
   - `border: 1px solid var(--color-border)`
   - `background: var(--color-surface)`
   - `color: var(--color-text)`
   - `font-family: var(--font-sans)`
   - `font-size: 0.9rem`
   - `padding: var(--space-sm) var(--space-md)`
   - `border-radius: var(--radius-md)`
   - `cursor: pointer`
   - `transition: all var(--transition-base)`
   - `min-height: 48px` (tap target)
   - Hover: `background: var(--color-accent-soft); border-color: var(--color-accent)`
   - Active: `transform: scale(0.97)`
   - Disabled: `opacity: 0.5; pointer-events: none`

10. **Scrollbar styling:**
    - Webkit scrollbar: width 6px
    - Track: transparent
    - Thumb: `var(--color-border)`, border-radius 3px
    - Thumb hover: `var(--color-text-muted)`
    - Firefox: `scrollbar-width: thin; scrollbar-color: var(--color-border) transparent`

11. **Selection color:**
    - `::selection { background: var(--color-accent-soft); color: var(--color-text); }`

12. **Focus rings:**
    - `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`
    - `:focus:not(:focus-visible) { outline: none; }`

13. **Charts section (`.main-view__charts`):**
    - `display: flex; flex-direction: column; gap: var(--space-md)`

**Rules:**

- Every single color must use a CSS variable from `tokens.css` — NO hardcoded hex/rgb values anywhere.
- Every spacing value must use `var(--space-*)` tokens.
- Every border-radius must use `var(--radius-*)` tokens.
- Every transition must use `var(--transition-*)` tokens.

## Design Language

- Clean, minimal, dark-mode-first
- Monospace font for all numbers and counts
- Large tap targets for mobile (min 48px height on interactive elements)
- Accent color: electric blue `#1a56db` light / `#6a9eff` dark
- Smooth transitions on all state changes (0.2s ease)
- No gradients. Flat surfaces. Subtle borders.

## Done

Run `npm run dev` and confirm no console errors before finishing.
