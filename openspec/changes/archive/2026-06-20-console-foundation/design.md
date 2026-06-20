## Context

Foundation slice for the agent console. No UI is built here — this only
establishes the data model, the mock fixture, and the Zustand slice
conventions that every later console slice (`console-identity-status`,
`console-journal`, metrics, objectives) will read from. Mirrors the existing
`createSessionSlice` pattern (mock-seeded, no live API in this repo).

## Goals / Non-Goals

**Goals:** an `Agent` type matching the frozen backend contract field names
(`id`, `name`, `status`, `phase`, `market_mode`, `last_heartbeat`); a
single-valued `AgentStatus` lifecycle union with the canonical labels
("Paper trading" | "Eligible" | "Live" | "Demoted"); `strategy` and
`watchlist` fields the console can read; a seeded mock fixture; a Zustand
slice composed into the root store.

**Non-Goals:** rendering the agent anywhere in the UI; live WebSocket or REST
wiring; promote/demote/kill actions; touching or migrating the existing
`Session` model and its slice.

## Decisions

**1. No new shadcn primitive.** This is a data-layer-only change — no
components are added or touched.

**2. Files.**
- `src/types/index.ts` — add `AgentStatus` (`"Paper trading" | "Eligible" |
  "Live" | "Demoted"`), `AgentStrategy` ({ name, version }), and `Agent`
  ({ id, name, status: AgentStatus, phase, market_mode, last_heartbeat,
  strategy: AgentStrategy, watchlist: string[] }); extend `AppStore` with
  `agent: Agent` + `setAgent`.
- `src/data/mockAgent.ts` — a single mock `Agent` object: status `"Paper
  trading"` (the canonical in-evaluation label), a `phase` and `market_mode`
  consistent with the frozen contract (`market_mode: "spot"`), a `strategy`
  name+version, and a `watchlist` of a few token symbols.
- `src/features/agent-core/store/createAgentSlice.ts` — mirrors
  `createSessionSlice`: seeds `mockAgent`, exposes `setAgent`.
- `src/store/useAppStore.ts` — compose `createAgentSlice` alongside the
  existing slices.

**3. Status is single-valued by construction.** `AgentStatus` is a string
literal union (not a set/array), and `Agent.status` holds exactly one of the
four labels — the type system itself prevents holding two statuses at once.
The canonical in-evaluation label is `"Paper trading"` (not "Forward
testing") to match the frozen contract terminology.

**4. Framework-agnostic.** No react-router imports in the slice or fixture;
data flows through `useAppStore` only — ports 1:1 into apps/dashboard later.

**5. Session model untouched.** `createSessionSlice`, `mockSessionData`, and
the `Session` type are not modified. `createAgentSlice` is additive and
composed alongside them in `useAppStore.ts`.
