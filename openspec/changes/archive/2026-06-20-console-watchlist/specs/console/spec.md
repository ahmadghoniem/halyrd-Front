## ADDED Requirements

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
