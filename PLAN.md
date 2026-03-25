# TRACKER — Architecture & Execution Plan

## Overview

A two-person daily tracker SPA. Two users count occurrences of three
categories (X, Y, Z) per day. Data lives in Supabase Postgres. The app is
a Vite + React SPA deployed to GitHub Pages, talking directly to Supabase
from the browser.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    GitHub Pages (static)                 │
│                      dist/index.html                    │
└──────────────────────────┬──────────────────────────────┘
                           │ serves
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Vite + React SPA                       │
│                                                         │
│  ┌──────────┐  ┌────────────┐  ┌──────────────────────┐ │
│  │  Auth     │  │  Zustand   │  │  Supabase Client     │ │
│  │ Passcode  │──│  Store     │──│  (lib/supabase.js)   │ │
│  │ WhoAreYou │  │ (useStore) │  │  fetchCounts()       │ │
│  └──────────┘  └─────┬──────┘  │  upsertCount()       │ │
│                      │         │  getToday()           │ │
│  ┌───────────────────┼─────┐   └──────────┬───────────┘ │
│  │     Main View     │     │              │             │
│  │  ┌────────────────┤     │              │             │
│  │  │ TopBar         │     │              │             │
│  │  ├────────────────┤     │              │             │
│  │  │ TensorGrid ◆◆◆ │ ←──sync──── useSync (4s poll)  │ │
│  │  ├────────────────┤     │              │             │
│  │  │ CounterPanel   │─────┼──────────────┘             │
│  │  ├────────────────┤     │                            │
│  │  │ HistoryView    │─────┼── fetches last 14 days     │
│  │  ├────────────────┤     │                            │
│  │  │ DailyChart     │     │                            │
│  │  │ TrendChart     │─────┼── fetches last 14 days     │
│  │  └────────────────┘     │                            │
│  └─────────────────────────┘                            │
└─────────────────────────────────────────────────────────┘
                           │
                           │ HTTPS (PostgREST)
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Supabase Postgres                          │
│                                                         │
│  daily_counts (id uuid, date, person, x, y, z)         │
│  UNIQUE (date, person)                                  │
└─────────────────────────────────────────────────────────┘
```

## Screen Flow

```
[Passcode] ──correct──> [WhoAreYou] ──pick person──> [Main View]
```

## Contract Files (written by Agent Zero — DO NOT MODIFY)

| File                     | Purpose                                     |
|--------------------------|---------------------------------------------|
| `vite.config.js`         | Vite config with `base: './'` for GH Pages  |
| `.env`                   | Supabase URL and anon key                   |
| `src/lib/supabase.js`    | Supabase client + helpers                   |
| `src/store/useStore.js`  | Zustand store (screen, person, rows, etc.)  |
| `src/hooks/useSync.js`   | 4-second polling hook for main screen       |
| `src/main.jsx`           | Vite entry point                            |
| `src/App.jsx`            | Screen router + MainView layout             |
| `src/styles/tokens.css`  | Design tokens (colors, spacing, fonts)      |

## Sub-Prompt Execution Order

All prompts can technically run in parallel since they own non-overlapping
files. However, the recommended order for a sequential run is:

### PROMPT F — Global Styles (run first)

| | |
|---|---|
| **Owns** | `src/styles/global.css` |
| **Reads** | `src/styles/tokens.css`, `src/App.jsx` |
| **Produces** | CSS reset, body styles, layout classes, button base, scrollbar, focus rings |

### PROMPT A — Auth Components

| | |
|---|---|
| **Owns** | `src/components/Auth/Passcode.jsx`, `src/components/Auth/WhoAreYou.jsx` |
| **Reads** | `src/store/useStore.js`, `src/styles/tokens.css` |
| **Produces** | Passcode gate screen, person selection screen |

### PROMPT B — Counter Components

| | |
|---|---|
| **Owns** | `src/components/Counter/CounterPanel.jsx`, `src/components/Counter/CounterButton.jsx` |
| **Reads** | `src/store/useStore.js`, `src/lib/supabase.js`, `src/styles/tokens.css` |
| **Produces** | Three +X/+Y/+Z increment buttons with pulse animation |

### PROMPT C — TensorGrid

| | |
|---|---|
| **Owns** | `src/components/TensorGrid/TensorGrid.jsx` |
| **Reads** | `src/store/useStore.js`, `src/styles/tokens.css` |
| **Produces** | 2x3 matrix hero display with totals, highlighting, and pulse animations |

### PROMPT D — History Components

| | |
|---|---|
| **Owns** | `src/components/History/HistoryView.jsx`, `src/components/History/HistoryRow.jsx` |
| **Reads** | `src/lib/supabase.js`, `src/store/useStore.js`, `src/styles/tokens.css` |
| **Produces** | Collapsible 14-day history with mini tensor per row |

### PROMPT E — Charts Components

| | |
|---|---|
| **Owns** | `src/components/Charts/DailyChart.jsx`, `src/components/Charts/TrendChart.jsx` |
| **Reads** | `src/lib/supabase.js`, `src/store/useStore.js`, `src/styles/tokens.css` |
| **Produces** | Stacked bar chart (today) + line chart (14-day trend) using recharts |

## File Ownership Matrix

```
File                                    F  A  B  C  D  E
──────────────────────────────────────  ── ── ── ── ── ──
src/styles/global.css                   W
src/components/Auth/Passcode.jsx           W
src/components/Auth/WhoAreYou.jsx          W
src/components/Counter/CounterPanel.jsx       W
src/components/Counter/CounterButton.jsx      W
src/components/TensorGrid/TensorGrid.jsx         W
src/components/History/HistoryView.jsx               W
src/components/History/HistoryRow.jsx                 W
src/components/Charts/DailyChart.jsx                     W
src/components/Charts/TrendChart.jsx                     W

W = writes/owns    (blank) = no access
```

No overlaps. Each agent touches only its assigned files.

## Build & Verify

After all prompts have been executed:

```bash
cd tracker
npm run build
```

Verify that `dist/` folder is created with `index.html` and `assets/`.

## Deployment to GitHub Pages

1. Create a GitHub repository (e.g., `tracker`).
2. Copy the **contents** of `dist/` (not the folder itself) to the repo root:
   ```bash
   cd dist
   git init
   git add -A
   git commit -m "Deploy tracker"
   git remote add origin https://github.com/YOUR_USER/tracker.git
   git push -u origin main --force
   ```
3. In the repo settings, go to **Pages** → Source → **Deploy from a branch** → select `main` / `/ (root)`.
4. The app will be live at `https://YOUR_USER.github.io/tracker/`.

Alternative (keeping source and dist separate):
- Push the full source to `main`.
- Use a `gh-pages` branch with only the `dist/` contents.
- Or use GitHub Actions to build and deploy automatically.

## Inter-Component Communication

- **Store → Components**: All components read from Zustand store via `useStore`.
- **Counter → TensorGrid**: CounterPanel dispatches `window.dispatchEvent(new CustomEvent('count-pulse', { detail: { field } }))` after incrementing. TensorGrid listens for this event to animate the relevant cell.
- **Sync → Store**: `useSync` hook polls Supabase every 4 seconds and updates `rows` and `lastSync` in the store. All components reading `rows` automatically re-render.
