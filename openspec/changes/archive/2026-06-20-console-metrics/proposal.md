## Why

The KPI strip already covers most canonical `Metrics` fields (expectancy, win_rate,
net_return_pct via existing cards). Two gaps remain: the prop-firm "Avg R/R" card
shows a `maxRR`-based planned reward:risk that does NOT apply to spot trading, and
`trades_per_day` is not surfaced at all.

## What Changes

- **Remove** the prop-firm `AvgRRCard` (maxRR planned R:R — a stop-loss concept that
  does not apply to spot mean-reversion).
- **Add** a `trades_per_day` card in that slot — for now a plain NUMBER (no sparkline
  bars yet; the 7-day column-bar cadence is deferred).
- **Fix** the FE calculation to match the backend: `trades_per_day` = closed trades /
  evaluation-window days elapsed (Halyrd risk.py:136), NOT divided by days-with-trades
  (`uniqueDays` overstates the rate).
- Do NOT add a win/loss ratio (`ratio_avg_win_loss`) — the Wins/Losses summary cards
  stay exactly as they are.

Existing components: `AvgRRCard` (removed), `usePerformanceStats` (calc fixed),
`PerformanceDashboard` (slot swapped). New: `TradesPerDayCard`.

## Capabilities

### New Capabilities
- `console`: the KPI strip shows `trades_per_day` (as a number, computed per the
  backend definition) in place of the prop-firm Avg R/R metric.

## Impact

- **Code:** `src/features/performance-metrics/components/AvgRRCard.tsx` (removed),
  `src/features/performance-metrics/components/TradesPerDayCard.tsx` (new),
  `src/features/performance-metrics/hooks/usePerformanceStats.ts` (calc fix),
  `src/features/performance-metrics/components/PerformanceDashboard.tsx` (swap slot).
- **Out of scope:** the 7-day column-bar sparkline (deferred), `ratio_avg_win_loss`,
  any GitHub-activity-grid variation, `max_drawdown_pct` in the strip, live data.
