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

## Notes on removed prop-firm requirements

The prop-firm-era profit-target, consistency-rule, minimum-trading-days, and
minimum-profitable-days cards (and their corresponding objectives-slice keys)
are deleted from the codebase by this change — see `proposal.md` and
`design.md` for the full rationale and migration notes per card. They are
omitted from a `REMOVED Requirements` section here because they predate this
repo's adoption of OpenSpec tracking and were never captured as requirements
in `openspec/specs/console/spec.md`; there is nothing in the synced base spec
for the archive tooling to remove.
