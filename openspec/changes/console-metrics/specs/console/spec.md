## ADDED Requirements

### Requirement: trades_per_day in the KPI strip
The KPI strip SHALL display `trades_per_day` as a numeric metric. The value MUST be
computed as closed trades divided by evaluation-window days elapsed (matching the
backend definition), NOT divided by the count of days that had trades.

#### Scenario: Rate uses window days
- **WHEN** the agent has closed N trades over a W-day evaluation window
- **THEN** the KPI strip shows `trades_per_day` ≈ N / W
- **AND** the value is not inflated by counting only days that had trades

#### Scenario: Displayed, not gated
- **WHEN** `trades_per_day` is below the competition's ≥1/day guidance
- **THEN** the metric is shown as-is
- **AND** no promotion, eligibility, or UI flow is blocked because of it

## REMOVED Requirements

### Requirement: Prop-firm Avg R/R metric
**Reason:** the "Avg R/R" card showed a `maxRR`-based planned reward:risk, a
stop-loss / prop-firm concept that does not apply to spot mean-reversion (exits are
signal-based, "risk" is position-size %).
**Migration:** the card's grid slot is repurposed to display `trades_per_day`; the
realized win/loss ratio (`ratio_avg_win_loss`) is intentionally not surfaced.

#### Scenario: Avg R/R is gone
- **WHEN** the KPI strip renders
- **THEN** no "Avg R/R" / maxRR card is present
- **AND** its slot shows the `trades_per_day` metric instead
