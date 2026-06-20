## Context

Surgical alignment of the existing prop-firm KPI strip to Halyrd's canonical
`Metrics`. The strip already renders expectancy, win rate, and realized return %;
this change only repurposes the wrong "Avg R/R" slot and surfaces `trades_per_day`.

## Goals / Non-Goals

**Goals:** replace the spot-irrelevant Avg R/R card with a `trades_per_day` number
card; align the FE rate to the backend definition.

**Non-Goals:** the column-bar cadence sparkline (deferred — number only for now);
`ratio_avg_win_loss`; any activity-grid; live data.

## Decisions

**1. trades_per_day = closed trades / window days.** The backend defines it as
`trade_count / max(window_days_elapsed, 1)` (Halyrd risk.py:136). The current
`usePerformanceStats` divides by `uniqueDays` (days with >=1 trade), which overstates
the rate. Align the FE: divide by evaluation-window days elapsed. Until an agent
evaluation window is wired, derive window days from the trade date span (first..last
calendar days), not the count of active days.

**2. Number only.** The card shows the rate as a number (e.g. `1.4` + a muted
`trades / day` label). A 7-day column-bar sparkline and a 1/day reference line are
deferred to a later change. Per the Halyrd `metrics` spec, `trades_per_day` is
"displayed, not gated" (D5) — it must never block any flow.

**3. Files.**
- `src/features/performance-metrics/hooks/usePerformanceStats.ts` — fix `tradesPerDay`
  to divide by calendar-window days, not `uniqueDays`.
- `src/features/performance-metrics/components/TradesPerDayCard.tsx` — new; mirrors the
  compact card style of `AvgRRCard` (Card + CardHeader label + Tooltip + number).
- `src/features/performance-metrics/components/AvgRRCard.tsx` — removed.
- `src/features/performance-metrics/components/PerformanceDashboard.tsx` — replace the
  `AvgRRCard` import + grid cell with `TradesPerDayCard` (same `col-span`).

**4. Tokens.** Reuse the existing compact-card classes (`gap-2 py-2 text-xs
font-medium`, `text-xl font-normal` for the value). No new tokens.
