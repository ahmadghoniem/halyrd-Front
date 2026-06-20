## ADDED Requirements

### Requirement: Trade floor card
The objectives panel SHALL render a trade-floor card showing the number of
closed trades against the active evaluation preset's trade floor, presented
as the panel's lead indicator.

#### Scenario: Below the floor
- **WHEN** the agent's closed trade count is below the active preset's trade floor
- **THEN** the trade-floor card shows current closed trades against the floor
- **AND** the card's caption reads as evaluating / not enough trades yet

#### Scenario: Floor met
- **WHEN** the agent's closed trade count meets or exceeds the active preset's trade floor
- **THEN** the trade-floor card shows the floor as met
- **AND** the card no longer reads as evaluating / not enough trades yet

### Requirement: Evaluation window card
The objectives panel SHALL render an evaluation-window card showing the
current day of the evaluation window out of the window's total length, and
SHALL communicate that the window extends if the trade floor is unmet by the
window's end.

#### Scenario: Mid-window
- **WHEN** the agent is on day X of an N-day evaluation window
- **THEN** the evaluation-window card shows "day X of N"

#### Scenario: Window extension on unmet floor
- **WHEN** the evaluation window's final day is reached and the trade floor is not yet met
- **THEN** the evaluation-window card's total window length grows past its original N
- **AND** the card communicates that the window extended rather than ending evaluation

### Requirement: Active preset chip
The objectives panel header SHALL show a chip naming the active evaluation
preset (Conservative, Balanced, Aggressive, or Custom) whose thresholds set
the risk-headroom caps shown by the drawdown cards.

#### Scenario: Preset is shown
- **WHEN** the objectives panel renders
- **THEN** the panel header shows a chip naming exactly one of Conservative, Balanced, Aggressive, or Custom
- **AND** the chip is read-only (no edit affordance) in this panel

### Requirement: Risk-headroom cards reflect the active preset
The objectives panel SHALL continue to render daily-drawdown and max-drawdown
headroom cards, each comparing current usage against the cap set by the
active evaluation preset.

#### Scenario: Drawdown caps follow the preset
- **WHEN** the active evaluation preset is Conservative, Balanced, Aggressive, or Custom
- **THEN** the daily-drawdown and max-drawdown cards each compare current usage against that preset's daily-drawdown and max-drawdown caps respectively

### Requirement: Eligibility is emergent, not aggregated in this panel
The objectives panel SHALL NOT render a standalone eligibility/aggregator
card. The combined ELIGIBLE state (positive expectancy after fees, trade
floor met, no max-drawdown breach) is surfaced only by the console's header
status badge.

#### Scenario: No aggregator card
- **WHEN** the objectives panel renders, regardless of whether every eligibility criterion is currently met
- **THEN** no card or element in the panel displays a combined "Eligible" / aggregate eligibility state

## REMOVED Requirements

### Requirement: Profit target card
**Reason**: Halyrd has no fixed profit-percentage target — eligibility is
expectancy-based (positive expectancy after fees), not a percentage-of-capital
gate (Architecture D4).

**Migration**: Profitability evidence is no longer shown as a target/progress
pair in this panel. Expectancy is surfaced in the metrics strip
(`console-metrics`), and eligibility (which depends on positive expectancy
among other criteria) is surfaced on the header status badge.

The objectives panel previously rendered a profit-target card showing
realized profit progress against a fixed percentage target of starting
capital.

#### Scenario: Profit target no longer rendered
- **WHEN** the objectives panel renders
- **THEN** no profit-target card or fixed profit-percentage target is shown

### Requirement: Consistency rule card
**Reason**: the consistency rule (capping any single day's share of total
profit) is not enforced anywhere in Halyrd's risk engine; the profitability
definition is constant across every evaluation preset and never depends on
day-to-day profit distribution.

**Migration**: no replacement — consistency is not part of Halyrd's
eligibility model. No data is migrated.

The objectives panel previously rendered a consistency-rule card showing the
highest single day's profit share against a percentage threshold.

#### Scenario: Consistency rule no longer rendered
- **WHEN** the objectives panel renders
- **THEN** no consistency-rule card or single-day profit-share threshold is shown

### Requirement: Minimum trading days card
**Reason**: replaced by the evaluation window, which tracks elapsed days
against a window that extends if the trade floor is unmet, rather than a
fixed minimum count of days traded (Architecture D4).

**Migration**: use the evaluation-window card (day X of N) instead.

The objectives panel previously rendered a minimum-trading-days card showing
the count of days with at least one trade against a fixed minimum.

#### Scenario: Minimum trading days no longer rendered
- **WHEN** the objectives panel renders
- **THEN** no minimum-trading-days card or fixed day-count minimum is shown

### Requirement: Minimum profitable days card
**Reason**: replaced by the trade floor plus expectancy-based eligibility;
Halyrd does not require a minimum count of profitable days, since
profitability is judged on aggregate expectancy after fees, not day-by-day.

**Migration**: use the trade-floor card (current vs. floor closed trades)
plus the expectancy figure in the metrics strip instead.

The objectives panel previously rendered a minimum-profitable-days card
showing the count of days with greater than 0.5% gain against a fixed
minimum.

#### Scenario: Minimum profitable days no longer rendered
- **WHEN** the objectives panel renders
- **THEN** no minimum-profitable-days card or fixed profitable-day-count minimum is shown
