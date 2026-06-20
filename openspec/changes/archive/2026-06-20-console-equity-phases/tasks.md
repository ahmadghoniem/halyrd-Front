## 1. Feature — phase-split series

- [x] 1.1 `src/features/performance-chart/hooks/useChartData.ts`: add `phase: "paper" | "live"` to `ChartPoint`, derived from the underlying snapshot/trade data; default every point to `"paper"` when no live point exists
- [x] 1.2 `useChartData.ts`: return the index of the paper->live transition point (or `null` when the series is paper-only)
- [x] 1.3 acceptance: `chartData` carries a `phase` on every point; a paper-only series returns a `null` transition index

## 2. Feature — paper/live styling + promotion marker

- [x] 2.1 `EquityCurveChart.tsx`: split `chartData` into a paper slice and a live slice (live slice starts one point before the first live point so the segments connect with no gap)
- [x] 2.2 `EquityCurveChart.tsx`: render the paper slice with a desaturated `var(--muted-foreground)` stroke and `strokeDasharray="4 4"`
- [x] 2.3 `EquityCurveChart.tsx`: render the live slice (when present) with a solid `var(--success)` stroke, same `strokeWidth` as today
- [x] 2.4 `EquityCurveChart.tsx`: add a Recharts `ReferenceDot` at the transition point when one exists; render no marker and no live segment when the series is paper-only
- [x] 2.5 acceptance: with a paper-only series, the curve renders fully desaturated/dashed with no live segment and no marker; with a series containing a transition, the curve shows a dashed gray run into a solid green run with a dot at the join

## 3. Feature — empty state copy

- [x] 3.1 `EquityCurveChart.tsx`: replace "Preview - Sync Rewynd with FxReplay to see your equity curve." with an agent-appropriate empty-state line that names neither Rewynd nor FxReplay
- [x] 3.2 acceptance: the empty-state overlay shows the new copy and the underlying chart remains dimmed/non-interactive exactly as before
