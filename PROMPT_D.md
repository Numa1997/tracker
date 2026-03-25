# PROMPT D — History Components

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/components/History/HistoryView.jsx`
- `src/components/History/HistoryRow.jsx`

## Files you may READ (import from) but NEVER modify

- `src/lib/supabase.js` — `supabase` client, `getToday()`
- `src/store/useStore.js` — Zustand store (may read `person` for highlighting)
- `src/styles/tokens.css` — CSS custom properties

## Feature: History View

### `src/components/History/HistoryView.jsx`

A scrollable list showing the last 14 days of tracker data.

**Behavior:**

1. On mount, fetch the last 14 days of data from Supabase:
   ```js
   const { data } = await supabase
     .from('daily_counts')
     .select('*')
     .gte('date', fourteenDaysAgo)
     .order('date', { ascending: false })
   ```
   where `fourteenDaysAgo` is computed using `date-fns` `subDays` and `format`.
2. Group the results by date (each date may have 0, 1, or 2 person rows).
3. Render a section with title "History" and a scrollable container.
4. For each date in the last 14 days (even if no data exists), render a `<HistoryRow>`.
5. The list is collapsible — show a toggle button ("Show History" / "Hide History") that expands/collapses the entire list. Default to collapsed.

**Visual design:**

- Section title: "History", `var(--font-sans)`, 1rem, font-weight 600, `var(--color-text-muted)`, uppercase, letter-spacing 0.05em
- Toggle button: minimal, no background, `var(--color-accent)` text, underline on hover, font-size 0.85rem
- Scrollable container: max-height 400px, overflow-y auto, custom scrollbar styling (thin, accent-colored thumb)
- Gap between rows: `var(--space-sm)`

### `src/components/History/HistoryRow.jsx`

A single day's summary row.

**Props:** `{ date, rows, isToday }`

- `date` — ISO date string YYYY-MM-DD
- `rows` — array of 0-2 daily_counts objects for this date
- `isToday` — boolean

**Behavior:**

1. Display the date formatted nicely (e.g., "Mon Mar 25") using `date-fns` `format` and `parseISO`.
2. Show a "today" badge if `isToday` is true.
3. Show a compact mini tensor grid:
   ```
   Numa:  X:3  Y:1  Z:5  = 9
   Friend: X:2  Y:0  Z:4  = 6
   ```
   If a person has no data for this date, show all zeros.
4. Show a combined day total at the right end.

**Visual design:**

- Row container: `var(--color-surface)` background, `var(--radius-sm)` border radius, `1px solid var(--color-border)`, padding `var(--space-sm) var(--space-md)`
- Date text: `var(--font-sans)`, font-weight 600, `var(--color-text)`, font-size 0.85rem
- "Today" badge: small pill, `var(--color-accent)` background, white text, font-size 0.65rem, padding 2px 8px, border-radius 999px
- Mini tensor values: `var(--font-mono)`, font-size 0.75rem, `var(--color-text-muted)`
- Day total: `var(--font-mono)`, font-weight 700, `var(--color-text)`
- Rows with no data: slightly reduced opacity (0.5)
- All transitions use `var(--transition-base)`
- Write all styles as a `<style>` tag or CSS-in-JS within the component files (no external CSS file)

## Design Language

- Clean, minimal, dark-mode-first
- Monospace font for all numbers and counts
- Large tap targets for mobile (min 48px height on interactive elements)
- Accent color: electric blue `#1a56db` light / `#6a9eff` dark
- Smooth transitions on all state changes (0.2s ease)
- No gradients. Flat surfaces. Subtle borders.

## Done

Run `npm run dev` and confirm no console errors before finishing.
