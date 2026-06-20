## ADDED Requirements

### Requirement: Phase-aware equity curve
The console's equity curve SHALL split its series by the `EquitySnapshot`
`phase` field ({ ts, equity, phase, dd_from_peak }) and render the paper-phase
history desaturated with a dashed stroke and the live-phase history (when
present) as a solid `--success` stroke, with a promotion marker placed at the
paper-to-live transition point. The curve SHALL NOT render a high-water-mark
(HWM) marker. When no live phase exists yet, the curve SHALL render only the
desaturated/dashed paper segment, with no live segment and no promotion
marker.

#### Scenario: Paper-only series renders fully desaturated

- **WHEN** every point in the equity series carries `phase: "paper"`
- **THEN** the curve renders as a single desaturated, dashed stroke
- **AND** no live segment is drawn
- **AND** no promotion marker is drawn

#### Scenario: Promoted series renders both phases with a marker

- **WHEN** the equity series contains a transition from `phase: "paper"` to
  `phase: "live"`
- **THEN** the paper portion renders desaturated with a dashed stroke
- **AND** the live portion renders as a solid `--success` stroke
- **AND** a promotion marker is rendered at the point where the phase
  transitions from paper to live

#### Scenario: No high-water-mark marker is rendered

- **WHEN** the equity curve renders, regardless of phase composition
- **THEN** no high-water-mark marker is present anywhere on the chart

#### Scenario: Agent-appropriate empty state

- **WHEN** the equity curve has no actual snapshot data to render
- **THEN** the chart shows a dimmed placeholder series behind an overlay
- **AND** the overlay copy describes the agent's own state and does not
  reference Rewynd or FxReplay
