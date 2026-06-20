# Halyrd Console

Halyrd is a self-custodial AI paper-trading agent. The console is the
dashboard for watching an agent prove itself: it trades on paper, earns
eligibility through risk discipline, and graduates to live capital — all
visible in one place.

![React](https://img.shields.io/badge/React-19.1.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![License](https://img.shields.io/badge/License-MIT-green)

## What it shows

- **Agent identity & lifecycle**: name, strategy, market mode, and a status
  badge that tracks the agent through `Paper trading → Eligible → Live →
  Demoted`. Eligibility is emergent — there's no separate "eligibility"
  panel, just the badge.
- **Equity curve**: phase-aware — the paper-trading history renders
  desaturated and dashed, live history renders solid, and a marker shows the
  moment the agent was promoted to live capital.
- **Objectives**: trade floor and evaluation window progress against the
  active risk preset, plus daily/max drawdown tracking.
- **Performance metrics**: win rate, profit factor, expectancy, and
  trades/day (informational only — it never gates promotion).
- **Agent journal**: a chronological feed of fills, skips, risk vetoes, and
  status changes, so you can see *why* the agent did (or didn't do)
  something.
- **Watchlist**: the tokens the agent is currently monitoring.

## Tech stack

- **React 19** + **TypeScript** (strict)
- **Vite 7** for dev/build
- **Tailwind CSS 4** with semantic design tokens (`src/index.css`)
- **shadcn/ui** (new-york style) + **lucide-react** icons
- **Zustand 5** for state, composed from per-feature slices
- **Recharts 2** for the equity curve

## Project structure

```text
src/
├── app/                      # App shell, routes, pages
├── components/
│   ├── layout/               # Header, Sidebar, Footer
│   └── ui/                   # shadcn primitives
├── features/                 # Feature-based modules
│   ├── agent-core/           # Agent identity + lifecycle status
│   ├── agent-journal/        # Journal feed (fills, skips, vetoes)
│   ├── agent-watchlist/      # Watched tokens
│   ├── objectives-tracking/  # Trade floor, evaluation window, drawdowns
│   ├── performance-chart/    # Phase-aware equity curve
│   ├── performance-metrics/  # Win rate, expectancy, trades/day, etc.
│   ├── trade-history/        # Tabular trade data
│   └── session-management/   # Session/account data
├── store/                    # Zustand store composition root
├── types/                    # Shared TypeScript types
├── utils/                     # Shared utilities
└── main.tsx                  # App entry point
```

## Development

```bash
npm install
npm run dev          # start the dev server
npm run type-check   # tsc --noEmit
npm run build        # production build
```

## License

MIT — see [LICENSE](LICENSE) for details.

---

**Disclaimer**: This console is for monitoring and analytical purposes.
Nothing here is financial advice; trading involves risk.
