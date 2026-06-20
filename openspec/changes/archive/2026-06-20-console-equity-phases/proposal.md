## Why

Halyrd's product thesis is that an agent must prove risk discipline on paper
before it earns live capital (PAPER -> ELIGIBLE -> LIVE -> DEMOTED). The
console's equity curve today renders a single undifferentiated line and a
Rewynd-heritage empty-state ("Sync Rewynd with FxReplay…") left over from the
prop-firm playground this app was forked from. Neither communicates the
paper-vs-live distinction that is core to the product story: a viewer should
be able to look at the curve and immediately see "this stretch was simulated,
this stretch is real money, and here is the moment it graduated." This slice
makes the equity curve phase-aware.

## What Changes

- **Split** the equity series by the `EquitySnapshot.phase` field so the
  curve can be styled per phase instead of as one undifferentiated line.
- **Style the paper-phase segment** desaturated/grayscale with a dashed
  stroke — it reads as "this was simulated."
- **Style the live-phase segment** as a solid `--success` stroke — it reads
  as "this is real."
- **Add a promotion marker** (Recharts `ReferenceDot`) at the paper-to-live
  transition point, marking the moment the agent graduated.
- **Replace** the Rewynd-heritage empty-state copy with an agent-appropriate
  placeholder.
- Explicitly **no high-water-mark (HWM) marker** is added in this slice — the
  chart never had one; this change does not introduce one.

In the current build the agent has no live phase yet (paper-only): only the
desaturated/dashed paper segment renders, with no live segment and no
promotion marker. The live segment, its `--success` styling, and the
promotion marker activate once a real promotion timestamp exists in the data
(Change #2b, out of scope here) — the component logic for both phases ships
now so the grayscale-before-promotion reads correctly as "simulated" from day
one.

Existing components: `EquityCurveChart` (modified — phase-split series,
phase-aware styling, promotion marker, new empty state). No new shadcn
primitive; `Card` / `ChartContainer` / `ChartTooltip` are reused unchanged.

## Capabilities

### Modified Capabilities
- `console`: the equity curve requirement is updated to require phase-split
  rendering (paper desaturated/dashed, live solid `--success`), a promotion
  marker at the phase transition, no HWM marker, and an agent-appropriate
  empty state.

## Impact

- **Code:** `src/features/performance-chart/components/EquityCurveChart.tsx`,
  `src/features/performance-chart/hooks/useChartData.ts` (phase-aware split).
- **Depends on:** `console-foundation` (agent data-model/store conventions).
- **Out of scope:** the live-phase data source / promotion event itself
  (Change #2b — this slice consumes `phase` wherever it already exists in the
  snapshot data); the high-water-mark marker (not present today, not added
  here); equity series downsampling.
