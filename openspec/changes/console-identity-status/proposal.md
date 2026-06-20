## Why

The header still shows prop-firm chrome — a rewynd logo, a session id
(`#session`), and a capital figure (`$100K`) that's redundant with
balance/PnL shown elsewhere on the console. None of it answers the
question an agent console header should answer: which agent is this,
which strategy is it running, and where is it in its lifecycle
(PAPER -> ELIGIBLE -> LIVE -> DEMOTED, per Architecture D3/D4)? The
header is the first thing on the page and the natural home for agent
identity + lifecycle status.

## What Changes

- **Replace** the rewynd logo + session id + capital readout in the
  header with an identity cluster: agent name, strategy name + version,
  a small `spot` market-mode chip, and a lifecycle status badge.
- Reserve a **slot** in the identity cluster for watchlist token badges
  (built separately in `console-watchlist`) — do not build the badges
  here.
- **Extend** `StatusBadge` to carry the agent lifecycle statuses
  `"Paper trading"` | `"Eligible"` | `"Live"` | `"Demoted"`, one status
  shown at a time, reusing the existing dot+label Badge convention.
- When the lifecycle status is `"Eligible"`, surface a **display-only**
  "Promote to live" signal next to the badge. It is a visual CTA only —
  it performs no action. The actual promote action and its force-promote
  confirmation modal are deferred to a later change; auto-promotion
  stays off/stubbed post-hackathon (Architecture D3).

Existing components: `Header` (modified), `StatusBadge` (modified —
status union extended). No new shadcn primitive.

## Capabilities

### Modified Capabilities
- `console`: the header identity requirement changes from
  logo/session-id/capital to an agent identity cluster; the status
  badge requirement extends to cover the four agent lifecycle states.

### New Capabilities
- `console`: an eligible-state promote signal — a non-acting CTA shown
  only while the agent's lifecycle status is `"Eligible"`.

## Impact

- **Code:** `src/components/layout/Header.tsx`,
  `src/components/ui/status-badge.tsx`, `src/types/index.ts`
  (`StatusBadgeProps` status union).
- **Out of scope:** the promote action and force-promote modal (Change
  #2b); on-chain identity values — ERC-8004 id, profile URI, bscscan
  link (Change #2a, this change reserves one proof-link slot for the
  track-record link only); watchlist token badges (`console-watchlist`);
  spot/futures mode switching (spot-only per D20).
