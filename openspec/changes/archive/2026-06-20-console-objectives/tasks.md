## 1. Remove the four prop-firm cards and their slice keys

- [x] 1.1 Delete `src/features/objectives-tracking/components/ProfitTargetCard.tsx`
- [x] 1.2 Delete `src/features/objectives-tracking/components/ConsistencyRuleCard.tsx`
- [x] 1.3 Delete `src/features/objectives-tracking/components/MinimumTradingDaysCard.tsx`
- [x] 1.4 Delete `src/features/objectives-tracking/components/MinimumProfitableDaysCard.tsx`
- [x] 1.5 `createObjectivesSlice.ts`: remove `profitTarget`, `consistencyRule`, `consistencyRuleBroken`, `minimumTradingDays`, `minimumProfitableDays` from the `Objectives` interface, `INITIAL_OBJECTIVES`, and `getChallengeStatus`'s `allObjectivesMet` check
- [x] 1.6 acceptance: the objectives panel renders with no Profit Target, Consistency Rule, Minimum Trading Days, or Minimum Profitable Days card, and the store holds no keys for them

## 2. Add TradeFloorCard + EvaluationWindowCard

- [x] 2.1 `createObjectivesSlice.ts`: add `closedTrades`, `tradeFloor`, `windowDayElapsed`, `windowDays`, `activePreset` state plus an `updateEvaluationProgress` setter
- [x] 2.2 `TradeFloorCard.tsx`: current/floor closed trades (`{closedTrades} / {tradeFloor}`), `ProgressBar` (`bg-primary`), caption "Closed trades toward the floor" or "Evaluating — not enough trades yet" below the floor
- [x] 2.3 `EvaluationWindowCard.tsx`: day X of N (`Day {windowDayElapsed} / {windowDays}`), `ProgressBar` (`bg-primary`), caption noting the window extends if the trade floor is unmet
- [x] 2.4 acceptance: the panel shows current/floor closed trades and the current evaluation day out of the window length, each with a progress bar

## 3. Add the active-preset chip and wire the panel

- [x] 3.1 `ObjectivesDashboard.tsx`: add a header row with a `Badge` (`variant="secondary"`) reading `activePreset` (Conservative | Balanced | Aggressive | Custom)
- [x] 3.2 `ObjectivesDashboard.tsx`: render `TradeFloorCard` first, then `EvaluationWindowCard`, then the unmodified `DailyDrawdownCard` and `MaxDrawdownCard`
- [x] 3.3 acceptance: the panel header shows the active preset name; the panel lists, in order, trade floor, evaluation window, daily drawdown, and max drawdown — and no standalone eligibility/aggregator element is present anywhere in the panel
