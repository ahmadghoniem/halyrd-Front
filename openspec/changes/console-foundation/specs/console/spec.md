## ADDED Requirements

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
