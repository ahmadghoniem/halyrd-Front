## Context

The objectives panel (`src/features/objectives-tracking/`) is the last
prop-firm-shaped surface left in the console — six cards (`ProfitTargetCard`,
`DailyDrawdownCard`, `MaxDrawdownCard`, `MinimumTradingDaysCard`,
`MinimumProfitableDaysCard`, `ConsistencyRuleCard`) all driven by a
challenge-config slice (`createObjectivesSlice`, booleans like `profitTarget`,
`consistencyRule`). Halyrd's eligibility model (Architecture D4; Console
Overview section 6 (15)) keeps only two of those six ideas — max drawdown and
daily drawdown as risk-headroom guards — and replaces the rest with a trade
floor and an evaluation window, both scoped to a preset
(Conservative | Balanced | Aggressive | Custom). This change rebuilds the
panel against mock fixtures + the Zustand slice (no live API in this repo),
mirroring the existing card pattern (`Card` + `ProgressBar` + `Tooltip`).

## Goals / Non-Goals

**Goals:** remove the four prop-firm cards and their slice keys; keep the two
drawdown cards unmodified; add a `TradeFloorCard` (current/floor closed
trades) and an `EvaluationWindowCard` (day X of N, extends if the floor is
unmet); add a read-only active-preset chip on the panel header that names the
preset whose caps the drawdown cards read against.

**Non-Goals:** an eligibility aggregator card (eligibility is emergent, shown
only on the header status badge — `console-identity-status`); expectancy
display (metrics strip — `console-metrics`); preset *editing* (chip is
display-only); live WebSocket/REST wiring; the max-consecutive-losses
circuit-breaker (a stand-aside veto, not an eligibility criterion — out of
scope for this panel per Console Overview (15e)).

## Decisions

**1. No new shadcn primitive.** `Card` / `CardHeader` / `CardContent`,
`ProgressBar`, `Tooltip`, and `Badge` already exist and cover every new card
and the preset chip.

**2. Files removed.**
- `src/features/objectives-tracking/components/ProfitTargetCard.tsx`
- `src/features/objectives-tracking/components/ConsistencyRuleCard.tsx`
- `src/features/objectives-tracking/components/MinimumTradingDaysCard.tsx`
- `src/features/objectives-tracking/components/MinimumProfitableDaysCard.tsx`

**3. Files added.**
- `src/features/objectives-tracking/components/TradeFloorCard.tsx` — mirrors
  `MinimumTradingDaysCard`'s layout (current/target pair, `ProgressBar`,
  `filledColor="bg-primary"`): `{closedTrades} / {tradeFloor}` with caption
  "Closed trades toward the floor"; below the floor the caption reads
  "Evaluating — not enough trades yet" (Console Overview (15a)).
- `src/features/objectives-tracking/components/EvaluationWindowCard.tsx` —
  same current/target layout: `Day {windowDayElapsed} / {windowDays}`, caption
  "Evaluation window" with a sub-line noting the window extends if the trade
  floor isn't met by day N (Console Overview (15b)).
- Preset chip: a `Badge` (`variant="secondary"`) added inline in
  `ObjectivesDashboard.tsx`'s header row, no new file — reads `activePreset`
  off the slice, text = preset name (Conservative | Balanced | Aggressive |
  Custom).

**4. Files modified.**
- `src/features/objectives-tracking/components/ObjectivesDashboard.tsx` —
  drop the four removed card imports/elements; add `TradeFloorCard` (lead
  position, before the drawdown cards per (15a)'s "lead indicator" framing)
  and `EvaluationWindowCard`; add the header row with the preset `Badge`.
- `src/features/objectives-tracking/store/createObjectivesSlice.ts` — remove
  `profitTarget`, `consistencyRule`, `consistencyRuleBroken`,
  `minimumTradingDays`, `minimumProfitableDays` from the `Objectives`
  interface, `INITIAL_OBJECTIVES`, and `getChallengeStatus`'s
  `allObjectivesMet` check; add `closedTrades`, `tradeFloor`,
  `windowDayElapsed`, `windowDays`, `activePreset` state plus an
  `updateEvaluationProgress` setter (mirrors the existing `updateObjective`
  shape: read-modify-write via `set`). `dailyDrawdown`, `maxDrawdown`,
  `maxDailyLossBroken`, `maxDrawdownBroken` are untouched.

**5. Preset caps, not redefinition.** The preset only changes the numeric
caps `DailyDrawdownCard` / `MaxDrawdownCard` already read from `config`
(`dailyDrawdown`, `maxDrawdown`) — this change does not alter how those two
cards compute headroom; it adds the chip that names which preset produced the
caps currently in `config`.

**6. Framework-agnostic.** No react-router imports in any new/modified
feature file; all five cards plus the chip read from `useAppStore` only.

## Risks / Trade-offs

- The trade-floor/window fixture values are mocked (no live
  `GET /agents/current/evaluation` in this repo) — acceptance is visual/
  structural, not against real evaluation data.
- Keeping eligibility emergent (no aggregator card) means this panel alone
  never shows "Eligible" — that is intentional per the proposal and verified
  by a scenario asserting no eligibility/aggregator element is added here.
