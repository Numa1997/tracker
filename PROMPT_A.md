# PROMPT A — Auth Components

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/components/Auth/Passcode.jsx`
- `src/components/Auth/WhoAreYou.jsx`

## Files you may READ (import from) but NEVER modify

- `src/store/useStore.js` — Zustand store with `setScreen`, `setPerson`
- `src/styles/tokens.css` — CSS custom properties

## Feature: Passcode Screen

### `src/components/Auth/Passcode.jsx`

A full-screen passcode entry gate.

**Behavior:**

1. At the top of the file, define a constant: `const PASSCODE = '1234'` — the user can change this later.
2. Display a centered card with:
   - Title: "Enter Passcode"
   - Four circular digit indicators (filled vs empty) showing how many digits have been entered
   - A numeric keypad (1-9, 0) laid out in a 3-column grid, plus a backspace button
3. As the user taps digits, fill the indicators left to right.
4. When all 4 digits are entered:
   - If they match `PASSCODE`, call `setScreen('who')` from the store.
   - If they don't match, briefly shake the indicators (CSS animation), clear the input, and let them retry.
5. No "submit" button — auto-submit on 4th digit.

**Visual design:**

- Full viewport height, centered vertically and horizontally
- Dark background (`var(--color-bg)`)
- Card uses `var(--color-surface)` with `var(--radius-lg)` border radius
- Digit indicators: 14px circles, `var(--color-border)` when empty, `var(--color-accent)` when filled
- Keypad buttons: 64px x 64px circles, `var(--color-surface)` background, `var(--color-text)` text
- Keypad buttons have hover/active states with `var(--color-accent-soft)`
- Tap targets minimum 48px
- Use `var(--font-mono)` for digit display
- Shake animation on wrong passcode: horizontal translateX oscillation, 0.4s duration
- All transitions use `var(--transition-base)`
- Write all styles as a `<style>` tag or CSS-in-JS within the component file (no external CSS file)

## Feature: Who Are You Screen

### `src/components/Auth/WhoAreYou.jsx`

A person-selection screen shown after successful passcode.

**Behavior:**

1. At the top of the file, define constants: `const PERSON_A = 'Numa'` and `const PERSON_B = 'Friend'` — the user can change these later.
2. Display a centered layout with:
   - Title: "Who are you?"
   - Two large buttons, stacked vertically, one for each person
3. On tap:
   - Call `setPerson(name)` from the store
   - Call `setScreen('main')` from the store

**Visual design:**

- Full viewport height, centered vertically and horizontally
- Same background as Passcode
- Title in `var(--font-sans)`, large size (1.5rem), `var(--color-text)`
- Buttons: full width (max-width 280px), 64px height, `var(--color-surface)` background
- `var(--radius-md)` border radius, `1px solid var(--color-border)`
- Font size 1.1rem, `var(--color-text)`
- Hover: background shifts to `var(--color-accent-soft)`, border to `var(--color-accent)`
- Active: slight scale(0.98) transform
- 12px gap between the two buttons
- All transitions use `var(--transition-base)`
- Write all styles as a `<style>` tag or CSS-in-JS within the component file

## Design Language

- Clean, minimal, dark-mode-first
- Monospace font for all numbers and counts
- Large tap targets for mobile (min 48px height on interactive elements)
- Accent color: electric blue `#1a56db` light / `#6a9eff` dark
- Smooth transitions on all state changes (0.2s ease)
- No gradients. Flat surfaces. Subtle borders.

## Done

Run `npm run dev` and confirm no console errors before finishing.
