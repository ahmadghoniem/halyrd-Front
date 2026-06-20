## Why

The objectives panel today encodes a prop-firm challenge checklist — a fixed
profit target, a consistency rule, minimum trading days, minimum profitable
days — none of which Halyrd's risk engine enforces. Halyrd's eligibility
model is evidence, not a checklist (Halyrd Console Overview section 6 (15);
Architecture D4): an agent becomes eligible when, over an evaluation window
that extends if unmet, it has positive expectancy after fees, has closed at
least the trade floor of trades, and has not breached max drawdown. The
panel needs to be rebuilt to that real model before any later slice can
treat eligibility as a first-class concept.

## What Changes

- **Remove** `ProfitTargetCard` — Halyrd has no fixed profit-% target;
  profitability is expectancy-based, not a percentage gate (D4).
- **Remove** `ConsistencyRuleCard` — not enforced anywhere in the risk
  engine; the profitability definition is constant across presets.
- **Remove** `MinimumTradingDaysCard` and `MinimumProfitableDaysCard` —
  replaced by the trade floor and the evaluation window.
- **Remove** the `profitTarget`, `consistencyRule`, `consistencyRuleBroken`,
  `minimumTradingDays`, `minimumProfitableDays` keys from the objectives
  store slice (`createObjectivesSlice`), and drop them from
  `getChallengeStatus`.
- **Keep** `DailyDrawdownCard` and `MaxDrawdownCard` as risk-headroom guards
  — current usage vs. the active preset's caps.
- **Add** a `TradeFloorCard` — current vs. floor closed trades, the one
  genuinely missing eligibility piece (e.g. `8 / 10`), presented as the
  panel's lead indicator.
- **Add** an `EvaluationWindowCard` — day *X of N*, which extends if the
  trade floor is unmet by the window's end.
- **Add** an active-preset chip on the panel header — which `EvaluationConfig`
  preset (Conservative | Balanced | Aggressive | Custom) is active; the
  preset sets the headroom caps the drawdown cards read against.
- Eligibility itself stays **emergent** — no standalone aggregator/eligibility
  card is added here; the combined ELIGIBLE state is the header status badge
  (`console-identity-status`), and expectancy is a metrics-strip concern
  (`console-metrics`), not this panel's.

Existing components: `ProfitTargetCard`, `ConsistencyRuleCard`,
`MinimumTradingDaysCard`, `MinimumProfitableDaysCard` (all removed from the
panel and the codebase); `DailyDrawdownCard`, `MaxDrawdownCard` (kept,
unmodified). New: `TradeFloorCard`, `EvaluationWindowCard`, a preset chip on
`ObjectivesDashboard`.

## Capabilities

### Modified Capabilities
- `console`: the objectives panel reflects Halyrd's actual risk/eligibility
  model — risk headroom (max + daily drawdown vs. the active preset caps),
  the trade floor, and the evaluation window — instead of a prop-firm
  challenge checklist, and surfaces which evaluation preset is active.

## Impact

- **Code:** `src/features/objectives-tracking/components/ObjectivesDashboard.tsx`
  (card list + preset chip), `ProfitTargetCard.tsx` / `ConsistencyRuleCard.tsx`
  / `MinimumTradingDaysCard.tsx` / `MinimumProfitableDaysCard.tsx` (removed),
  `TradeFloorCard.tsx` / `EvaluationWindowCard.tsx` (new),
  `src/features/objectives-tracking/store/createObjectivesSlice.ts` (drop
  removed keys, add trade-floor / window / preset state).
- **Depends on:** `console-foundation` (agent data-model/store conventions).
- **Out of scope:** the lifecycle status badge and its ELIGIBLE display
  (`console-identity-status`); the metrics strip and expectancy display
  (`console-metrics`); live API/WebSocket wiring (mock fixture only);
  preset editing UI (presets are read-only here).
