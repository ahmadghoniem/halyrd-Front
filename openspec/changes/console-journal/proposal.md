## Why

Halyrd's product thesis is "the Risk Engine is the product" — pre-trade vetoes
emit a `risk_veto` the user can SEE in the journal and over WebSocket (Halyrd
README; API & DSL Reference section 4). The console has no journal surface today;
the right rail shows a prop-firm `DailyRecapView` instead. The journal is the
single most central agent-zone surface and the live home of `risk_veto`, so it
is the first visible slice to build.

## What Changes

- Add an **Agent Journal** feed (newest-first) that renders `JournalEntry`
  items: timestamp, type icon, tag chips, body text.
- `risk_veto` and quote-skip entries (`QUOTE_DIVERGENCE` / `QUOTE_STALE` /
  `INSUFFICIENT_LIQUIDITY`) render as tagged journal lines, with `risk_veto`
  visually flashed (left accent border + danger tint) — the "risk panel flash"
  the contract calls for.
- **Replace** `DailyRecapView` in the console right rail with `AgentJournalFeed`.
- Add a `journal` Zustand slice hydrated from a mock fixture (no live API yet).

Existing components: `DailyRecapView` (removed from console), `Card` / `Badge` /
`Separator` (reused, no new shadcn primitive). New: `AgentJournalFeed`,
`JournalEntryItem`, `createJournalSlice`, `mockJournal`.

## Capabilities

### New Capabilities
- `console`: an Agent Journal feed that streams `journal_entry` and `risk_veto`
  events as a tagged, newest-first list with veto/skip emphasis.

## Impact

- **Code:** `src/features/agent-journal/**`, `src/data/mockJournal.ts`,
  `src/types/index.ts` (JournalEntry), `src/store/useAppStore.ts` (compose slice),
  `src/app/pages/ConsolePage.tsx` (swap DailyRecapView -> AgentJournalFeed).
- **Depends on:** `console-foundation` (agent data-model/store conventions).
- **Out of scope:** live WS wiring (mock fixture only); promote/demote surfaces
  (Change #2b); journal pagination / infinite scroll (later).
