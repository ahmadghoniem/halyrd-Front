## Why

The console identity area (agent name / strategy name) currently shows no
sense of *what the agent trades*. Halyrd's architecture (section 3.5) has the
backend rank candidate tokens by liquidity, with the user picking 3–5 into a
watchlist (default top-N=4 at spawn); the watchlist does not change mid-
challenge. Surfacing that watchlist as a compact, glanceable avatar group next
to the agent's name gives an at-a-glance answer to "what is this agent
watching" without consuming right-rail space or requiring any new page.

## What Changes

- Add a display-only **watchlist avatar group** in the identity area, next to
  the agent/strategy name: 3–5 overlapping circular token logos.
- Token logos are sourced from `public/cryptochains-icons/` as **placeholders**
  (chain icons — bitcoin, ethereum, polygon, solana, sui, base — not actual BSC
  token logos); real per-token logos are a later slice.
- Truncate beyond a display cap with a trailing **+N** count chip when the
  watchlist exceeds the cap.
- Reserve a trailing transparent, dotted-border **+** avatar as the future
  entry point for the watchlist picker panel — rendered but not wired to any
  interaction.
- This is **display-only**: no picker UI, no `PUT …/watchlist` call. The
  watchlist is read from store state seeded by a mock fixture.

Existing components: none removed. New: `AgentWatchlistGroup`,
`createWatchlistSlice`, `mockWatchlist`. Requires the shadcn `avatar`
primitive (not yet installed in this repo).

## Capabilities

### New Capabilities
- `console`: the identity area renders the agent's watchlist (3–5 token
  symbols) as an overlapping avatar group, display-only, truncating beyond a
  cap with a `+N` chip.

## Impact

- **Code:** `src/features/agent-watchlist/**`, `src/data/mockWatchlist.ts`,
  `src/types/index.ts` (watchlist token entry shape), `src/store/useAppStore.ts`
  (compose slice), `src/components/layout/Header.tsx` (render the group in the
  identity area).
- **Depends on:** `console-foundation` (agent data-model/store conventions).
- **Out of scope:** the watchlist picker panel UI; the `PUT …/watchlist`
  endpoint and any mutation of the watchlist; real per-token BSC logos
  (placeholders only, via chain icons); re-picking the watchlist mid-challenge.
