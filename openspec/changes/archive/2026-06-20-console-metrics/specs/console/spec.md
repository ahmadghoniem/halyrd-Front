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

## Notes on the removed prop-firm metric

The prop-firm-era "Avg R/R" card (`maxRR`-based planned reward:risk — a
stop-loss / prop-firm concept that does not apply to spot mean-reversion,
where exits are signal-based and "risk" is position-size %) is deleted from
the codebase by this change; its grid slot is repurposed to display
`trades_per_day` (the realized win/loss ratio, `ratio_avg_win_loss`, is
intentionally not surfaced). This is omitted from a `REMOVED Requirements`
section here because it predates this repo's adoption of OpenSpec tracking
and was never captured as a requirement in `openspec/specs/console/spec.md`;
there is nothing in the synced base spec for the archive tooling to remove.
