# PROMPT E — Charts Components

You are working inside the `tracker/` Vite+React project.

## Files you OWN (create or modify ONLY these)

- `src/components/Charts/DailyChart.jsx`
- `src/components/Charts/TrendChart.jsx`

## Files you may READ (import from) but NEVER modify

- `src/lib/supabase.js` — `supabase` client, `getToday()`
- `src/store/useStore.js` — Zustand store (read `rows` for today's data, `person` for highlighting)
- `src/styles/tokens.css` — CSS custom properties

## Dependencies

This prompt uses the `recharts` library (already installed). Import from `recharts`:
- `BarChart`, `Bar`, `XAxis`, `YAxis`, `Tooltip`, `Legend`, `ResponsiveContainer`, `CartesianGrid`
- `LineChart`, `Line`

Also use `date-fns` for date manipulation: `subDays`, `format`, `parseISO`.

## Feature: Daily Chart

### `src/components/Charts/DailyChart.jsx`

A stacked bar chart showing today's X/Y/Z totals per person.

**Behavior:**

1. Read `rows` from the store (today's data).
2. Transform into chart data:
   ```js
   [
     { name: 'Numa', x: 3, y: 1, z: 5 },
     { name: 'Friend', x: 2, y: 0, z: 4 }
   ]
   ```
   If a person has no row, use zeros.
3. At the top of the file, define person name constants: `const PERSON_A = 'Numa'` and `const PERSON_B = 'Friend'`
4. Render a section with title "Today" and the stacked bar chart.
5. Three stacked bars per person: X, Y, Z.

**Chart configuration:**

- Use `<ResponsiveContainer width="100%" height={200}>`
- Stacked bars with these colors:
  - X: `var(--color-accent)` / `#6a9eff`
  - Y: `#f59e0b` (amber)
  - Z: `#10b981` (emerald)
- Tooltip: dark background (`#1a1d27`), light text, no border, `var(--radius-sm)` border-radius, `var(--font-mono)` for values
- CartesianGrid: dashed, `var(--color-border)` stroke, low opacity
- XAxis: `var(--color-text-muted)`, `var(--font-sans)`, fontSize 12
- YAxis: `var(--color-text-muted)`, `var(--font-mono)`, fontSize 12, allowDecimals false
- Legend: bottom, `var(--font-sans)`, fontSize 12
- Bar border-radius: 4px on top (use `radius={[4, 4, 0, 0]}`)

## Feature: Trend Chart

### `src/components/Charts/TrendChart.jsx`

A line chart showing total daily counts over the last 14 days, one line per person.

**Behavior:**

1. On mount, fetch 14 days of data from Supabase:
   ```js
   const { data } = await supabase
     .from('daily_counts')
     .select('*')
     .gte('date', fourteenDaysAgo)
     .order('date', { ascending: true })
   ```
2. Transform into chart data — one entry per date:
   ```js
   [
     { date: 'Mar 12', Numa: 9, Friend: 6 },
     { date: 'Mar 13', Numa: 12, Friend: 8 },
     ...
   ]
   ```
   For each date, sum x+y+z for each person. If a person has no data for a date, use 0.
3. Render a section with title "14-Day Trend" and the line chart.

**Chart configuration:**

- Use `<ResponsiveContainer width="100%" height={220}>`
- Two lines, one per person:
  - Person A line: `var(--color-accent)` / `#6a9eff`, strokeWidth 2
  - Person B line: `#f59e0b` (amber), strokeWidth 2
- Both lines: `type="monotone"`, dot size 4, activeDot size 6
- Tooltip: same styling as DailyChart tooltip
- CartesianGrid: same as DailyChart
- XAxis: show date labels (abbreviated), angle -45, textAnchor "end", height 50
- YAxis: `var(--color-text-muted)`, allowDecimals false
- Legend: bottom, `var(--font-sans)`, fontSize 12

**Visual design for both charts:**

- Section container: `var(--color-surface)` background, `var(--radius-lg)` border-radius, padding `var(--space-lg)`, `var(--shadow-sm)` shadow
- Section title: `var(--font-sans)`, 0.85rem, font-weight 600, `var(--color-text-muted)`, uppercase, letter-spacing 0.05em, margin-bottom `var(--space-md)`
- Gap between the two chart sections: `var(--space-md)`
- Loading state: show a subtle "Loading..." text in `var(--color-text-muted)` while fetching trend data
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
