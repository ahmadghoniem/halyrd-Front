## MODIFIED Requirements

### Requirement: Header identity cluster
The console header SHALL render an agent identity cluster — agent name,
strategy name and version, a `spot` market-mode chip, and a lifecycle
status badge — in place of any prop-firm branding, session id, or capital
readout. The cluster SHALL reserve one empty slot for future watchlist
token badges and one slot for a track-record proof link, without
populating either with content in this change.

#### Scenario: Identity cluster replaces prop-firm header
- **WHEN** the console header renders
- **THEN** it shows the agent name, the strategy name and version, and a `spot` chip
- **AND** no rewynd logo, session id, or capital figure is present

#### Scenario: Reserved slots are present but empty
- **WHEN** the console header renders
- **THEN** a watchlist-badge slot and a track-record proof-link slot exist in the layout
- **AND** neither slot renders watchlist badges, a track-record value, or a bscscan/explorer link

## ADDED Requirements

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
