## Why

The console today is wired to a prop-firm `Session` model (balance, capital,
challenge config) with no notion of a Halyrd `Agent` — the self-custodial
paper-trading agent that progresses PAPER -> ELIGIBLE -> LIVE -> DEMOTED
(Halyrd README; API & DSL Reference section 4). Every console slice still to
come (identity/status header, journal, metrics, objectives) needs a single
agent to read from. Before any of those surfaces can render real agent data,
the console needs the `Agent` type, a seeded mock fixture, and a Zustand slice
to hold it — the foundation the rest of the console build sits on.

## What Changes

- Add an `Agent` type ({ id, name, status, phase, market_mode,
  last_heartbeat }) plus an `AgentStatus` lifecycle union with exactly four
  labels: `"Paper trading"`, `"Eligible"`, `"Live"`, `"Demoted"` — single-valued,
  never more than one status at a time.
- Add a `strategy` shape ({ name, version }) and a `watchlist: string[]` (token
  symbols) the console can read off the agent.
- Add a `mockAgent` fixture and a `createAgentSlice` Zustand slice (mirrors
  `createSessionSlice`) seeded with a single mock agent.
- Compose `createAgentSlice` into the root store.
- The existing `Session` model and its slice are left untouched — other
  components still depend on it — this change adds the `Agent` model
  alongside it, it does not replace anything yet.

Existing components: none modified or removed. New: `mockAgent.ts`,
`createAgentSlice.ts`.

## Capabilities

### New Capabilities
- `console`: the console store exposes a single Agent — hydrated from a mock
  fixture — carrying a single-valued lifecycle status, a strategy name and
  version, and a watchlist of token symbols.

## Impact

- **Code:** `src/types/index.ts` (Agent, AgentStatus, strategy, watchlist
  fields), `src/data/mockAgent.ts` (new), `src/features/agent-core/store/createAgentSlice.ts`
  (new), `src/store/useAppStore.ts` (compose slice).
- **Depends on:** nothing (first agent-data-model slice).
- **Out of scope:** rendering the agent in the UI (`console-identity-status`);
  live API/WebSocket wiring; promote/demote actions; removing or migrating the
  existing `Session` model.
