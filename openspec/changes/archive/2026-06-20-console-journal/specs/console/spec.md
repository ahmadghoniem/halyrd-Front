## ADDED Requirements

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
