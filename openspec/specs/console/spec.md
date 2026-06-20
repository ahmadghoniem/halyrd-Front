# console Specification

## Purpose
TBD - created by archiving change console-foundation. Update Purpose after archive.
## Requirements
### Requirement: Agent data model
The console SHALL read a single `Agent` ({ id, name, status, phase,
market_mode, last_heartbeat }) from the application store, hydrated from a
mock fixture with no live API call.

#### Scenario: Store exposes a mock agent
- **WHEN** the console store initializes
- **THEN** it exposes a single `Agent` seeded from the mock fixture
- **AND** no network request is made to obtain it

### Requirement: Single-valued lifecycle status
The agent SHALL carry exactly one lifecycle status at a time, drawn from the
set `"Paper trading"`, `"Eligible"`, `"Live"`, `"Demoted"`.

#### Scenario: Status is one of the four canonical labels
- **WHEN** the mock agent is read from the store
- **THEN** its `status` field equals exactly one of `"Paper trading"`,
  `"Eligible"`, `"Live"`, or `"Demoted"`

#### Scenario: Status is never multi-valued
- **WHEN** the agent's `status` field is inspected
- **THEN** it holds a single string value, never a list or combination of
  statuses

### Requirement: Strategy and watchlist available to the console
The agent SHALL carry a `strategy` ({ name, version }) and a `watchlist`
(array of token symbols) that the console can read.

#### Scenario: Strategy name and version are present
- **WHEN** the mock agent is read from the store
- **THEN** its `strategy` field has a non-empty `name` and `version`

#### Scenario: Watchlist carries token symbols
- **WHEN** the mock agent is read from the store
- **THEN** its `watchlist` field is an array of one or more token symbol
  strings

### Requirement: Agent Journal feed
The console SHALL render an Agent Journal feed that lists `JournalEntry` items
({ ts, type, tags[], body }) newest-first, each showing a timestamp, a type
icon, its tag chips, and its body text.

#### Scenario: Entries render newest-first
- **WHEN** the console loads with journal entries in the store
- **THEN** the Agent Journal lists each entry with its timestamp, type icon, tag chips, and body
- **AND** the most recent entry appears at the top

#### Scenario: Empty journal
- **WHEN** the journal has no entries
- **THEN** the feed shows a muted "No journal activity yet" placeholder and no rows

### Requirement: Risk veto and skip emphasis
The feed SHALL visually distinguish `risk_veto` entries with a danger accent
(left border + danger-tinted background) so a policy veto is unmistakable, and
SHALL render quote-skip reasons (`QUOTE_DIVERGENCE`, `QUOTE_STALE`,
`INSUFFICIENT_LIQUIDITY`) as tagged journal lines.

#### Scenario: Risk veto flashes
- **WHEN** a `risk_veto` entry is rendered
- **THEN** its row shows a left accent border and a danger-tinted background distinct from normal entries
- **AND** its type chip reads as a destructive badge

#### Scenario: Quote skip is journaled
- **WHEN** an entry of type `skip` carries a `liquidity`, `divergence`, or `stale` tag
- **THEN** the entry renders as a normal journal line carrying that tag chip

### Requirement: Journal replaces Daily Recap in the rail
The console right rail SHALL render the Agent Journal in place of the prop-firm
Daily Recap view.

#### Scenario: Daily Recap is gone
- **WHEN** the console renders
- **THEN** the Agent Journal occupies the right rail and the Daily Recap view is not present

### Requirement: Journal feed is fed by store state
The feed SHALL read entries from the application store and MUST NOT import the
router, so it ports unchanged into the future dashboard app.

#### Scenario: Store-driven render
- **WHEN** a new entry is prepended to the journal store slice
- **THEN** it appears at the top of the feed without a page navigation

### Requirement: Agent lifecycle status badge
The header SHALL show a status badge carrying exactly one of the agent
lifecycle statuses — "Paper trading", "Eligible", "Live", or "Demoted" —
reusing the existing dot-plus-label badge convention. The badge SHALL
never show more than one status at a time.

#### Scenario: Single lifecycle status renders
- **WHEN** the agent's lifecycle status is one of "Paper trading", "Eligible", "Live", or "Demoted"
- **THEN** the header badge renders that label with its status dot
- **AND** no other lifecycle label is shown alongside it

### Requirement: Eligible promote signal
When the agent's lifecycle status is "Eligible", the header SHALL show a
"Promote to live" affordance as a display-only signal. The affordance
SHALL NOT trigger any promote action; the actual promotion action and its
force-promote confirmation are deferred to a later change, and
auto-promotion remains off/stubbed (Architecture D3 — manual promotion
only). This signal reflects computed eligibility (Architecture D4) and
does not gate forward testing, which remains the default mode rather than
a pass/fail checkpoint (Architecture D14).

#### Scenario: Signal shows only while Eligible
- **WHEN** the agent's lifecycle status is "Eligible"
- **THEN** the header shows a "Promote to live" affordance next to the status badge

#### Scenario: Signal is hidden for other statuses
- **WHEN** the agent's lifecycle status is "Paper trading", "Live", or "Demoted"
- **THEN** the "Promote to live" affordance does not render

#### Scenario: Signal performs no action
- **WHEN** the user interacts with the "Promote to live" affordance
- **THEN** no promote action is triggered and no modal opens

### Requirement: Watchlist avatar group in the identity area
The console identity area SHALL render the agent's watchlist (3–5 token
entries) as an overlapping circular avatar group of token logos, positioned
next to the agent/strategy name.

#### Scenario: Watchlist renders as overlapping avatars
- **WHEN** the console loads with a watchlist of 3–5 tokens in the store
- **THEN** the identity area shows one overlapping circular avatar per
  watchlist token, each displaying that token's logo
- **AND** the avatars render adjacent to the agent/strategy name

#### Scenario: Avatar falls back when a logo fails to load
- **WHEN** a watchlist token's logo image fails to load
- **THEN** that avatar shows a fallback (the token symbol's initial) instead
  of a broken image

### Requirement: Watchlist display is read-only
The watchlist avatar group SHALL be display-only: it MUST NOT expose any
control that edits, re-picks, or submits the watchlist.

#### Scenario: No mutation entry point is wired
- **WHEN** the watchlist avatar group is rendered
- **THEN** no element in the group triggers a watchlist update request
- **AND** the reserved trailing "+" avatar renders with no click handler

### Requirement: Watchlist truncates beyond the display cap
The avatar group SHALL truncate watchlist entries beyond a fixed display cap
and SHALL show a `+N` count chip representing the truncated remainder only
when the watchlist exceeds that cap.

#### Scenario: Watchlist within the cap shows no chip
- **WHEN** the watchlist has 5 or fewer entries
- **THEN** every entry renders as an avatar
- **AND** no `+N` chip is shown

#### Scenario: Watchlist beyond the cap shows a chip
- **WHEN** the watchlist has more entries than the display cap
- **THEN** only the capped number of avatars render
- **AND** a `+N` chip renders showing the count of remaining entries

### Requirement: Reserved entry point for the future picker
The avatar group SHALL reserve a trailing visually-distinct "+" avatar slot as
the future entry point for the watchlist picker panel, without wiring it to
any picker UI or backend call.

#### Scenario: Reserved slot is visually distinct and inert
- **WHEN** the avatar group is rendered
- **THEN** a trailing avatar with a transparent fill and dotted border is shown
- **AND** interacting with it has no effect (no panel opens, no request fires)

### Requirement: Watchlist group is fed by store state
The avatar group SHALL read the watchlist from the application store and MUST
NOT import the router, so it ports unchanged into the future dashboard app.

#### Scenario: Store-driven render
- **WHEN** the watchlist in the store slice changes
- **THEN** the avatar group re-renders to reflect the updated entries without
  a page navigation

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

