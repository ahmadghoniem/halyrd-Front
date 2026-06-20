## Context

`EquityCurveChart` currently renders one `Area` series (`cumulativePnL`) built
from local `Trade[]` data via `useChartData`, with no concept of phase. The
frozen contract's `EquitySnapshot` shape is `{ ts, equity, phase,
dd_from_peak }` — `phase` is already on the wire shape this component should
eventually consume. This slice introduces phase-aware rendering: split the
series into a paper segment and a live segment, style each distinctly, and
mark the transition. No live API exists in this repo yet, so phase comes from
whatever mock/fixture data already backs the chart; this change does not add
a new fixture or store slice, only the phase-split + styling + marker logic
and the prop/data shape needed to drive it.

## Goals / Non-Goals

**Goals:** split the equity line into a paper segment (desaturated,
dashed) and a live segment (solid `--success`); place a `ReferenceDot`
promotion marker at the paper->live transition; replace the Rewynd empty-state
copy with agent-appropriate copy; degrade gracefully to paper-only rendering
(no live segment, no marker) when no promotion has occurred yet.

**Non-Goals:** wiring a live data source or real promotion timestamp (#2b);
adding a high-water-mark marker (none exists today; none is added);
downsampling or virtualizing the equity series; animating the transition.

## Decisions

**1. No new shadcn primitive.** `Card`, `CardHeader`, `CardTitle`,
`CardContent`, `ChartContainer`, and `ChartTooltip` are reused unchanged from
`src/components/ui/card.tsx` and `src/components/ui/chart.tsx`.

**2. Files.**
- `src/features/performance-chart/hooks/useChartData.ts` — each `ChartPoint`
  gains a `phase: "paper" | "live"` field (derived from the underlying
  snapshot/trade data; defaults every point to `"paper"` until a live point
  exists, matching the current paper-only build). The hook also returns the
  index (or `null`) of the last paper point / first live point so the chart
  can place the promotion marker without re-deriving it.
- `src/features/performance-chart/components/EquityCurveChart.tsx` — split
  `chartData` into a paper slice and a live slice (the live slice starts one
  point before the first live point so the lines connect with no visual
  gap); render two `Area`/`Line` segments instead of one, add a
  `ReferenceDot` at the transition point, replace the empty-state `<p>` copy.

**3. Tokens / styling.**
- Paper segment: desaturated stroke using `var(--muted-foreground)`,
  `strokeDasharray="4 4"`, no fill (or fill at the existing low opacity) —
  reads as grayscale/simulated against the colored live segment.
  `var(--muted-foreground)` is the only existing token that reads as
  "desaturated" against both light and dark themes (`src/index.css`); no new
  token is introduced, and this replaces the existing `--primary` violet
  single-series styling for the paper portion of the line.
- Live segment: solid stroke `var(--success)`, `strokeWidth={2}`, matching
  the weight of the current single-series line.
- Promotion marker: `<ReferenceDot>` at the transition point's `x`/`y`, `r={5}`,
  `fill="var(--success)"`, `stroke="var(--background)"` so it reads as a
  distinct dot on top of the line join.
- No `--marker-hwm` usage anywhere in this component — that token exists in
  `src/index.css` for a different, not-yet-built marker and is explicitly out
  of scope here.
- Empty state: same placement/overlay mechanics as today
  (`bg-background/80 backdrop-blur-sm` pill, `pointer-events-none opacity-40`
  on the chart beneath it), copy changes from "Preview - Sync Rewynd with
  FxReplay to see your equity curve." to an agent-appropriate line, e.g.
  "No equity history yet - the agent hasn't logged a snapshot." (exact
  copy is an implementation detail; it must not reference Rewynd or FxReplay).

**4. Framework-agnostic.** No react-router imports in the feature; the
component continues to read trade/session data via `useAppStore` only, so it
ports unchanged into the future dashboard app.
