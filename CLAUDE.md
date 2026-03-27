# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:5173
npm run build      # tsc type-check + vite production build
npm run lint       # ESLint
npm run preview    # Preview production build locally
```

Dependencies must be installed with `--legacy-peer-deps` due to a peer conflict between `@tailwindcss/vite` (requires vite ^5–7) and the project's vite 8:

```bash
npm install <package> --legacy-peer-deps
```

## Architecture

The app is a single-page, client-only React 19 + TypeScript + Vite 8 application. There is no router — screen state is managed with a simple `Screen` union type in `App.tsx`:

```
welcome → question (index 0–7) → results
```

`App.tsx` owns all state: current screen, current dimension index, and the scores record (`Record<string, number>`). It passes callbacks down to screens; no context or global state library is used.

**Data layer** — `src/data/dimensions.ts` is the single source of truth for the 8 wellness dimensions (id, name, icon, color, question copy, low/high labels). All screens derive their content from this array. The `color` field (hex) is used for per-dimension theming inline throughout the question and results screens.

**Screens** live in `src/screens/`:
- `WelcomeScreen` — animated intro; no props besides `onStart`
- `QuestionScreen` — receives a single `Dimension` plus `index/total/initialValue`; local `value` state for the slider; emits score on Next
- `ResultsScreen` — receives the completed `scores` record; computes overall average, sorts dimensions, fires confetti on mount

## Styling

Tailwind CSS v4 is configured via the `@tailwindcss/vite` plugin (no `tailwind.config.*` file). Custom design tokens are declared with `@theme` in `src/index.css`. Most component styles are **inline** (React `style` prop) rather than Tailwind utility classes — this was a deliberate choice for dynamic per-dimension color values.

**Design tokens (tabi brand):**
- Sage: `#8B9D83` · Forest: `#4A5D52` · Beige: `#F5F1EB` · Text: `#2D3B35` · BG: `#FAFAF8`
- Display font: Cormorant Garamond (serif) · Body: Nunito (sans-serif)
- Both fonts loaded from Google Fonts in `index.html`

`src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge) for any class merging needs.

## Frontend Components

Use the **shadcn** and **Magic UI** MCP servers when adding UI components.

## Key dependencies

| Package | Purpose |
|---|---|
| `framer-motion` | Slide transitions between questions (`AnimatePresence`), entrance animations |
| `recharts` | `RadarChart` on the results screen |
| `canvas-confetti` | Celebration burst when results load |
| `lucide-react` | Icon library (available, not yet used) |
