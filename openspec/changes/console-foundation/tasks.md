## 1. Feature — agent type, mock fixture, and store slice

- [x] 1.1 `src/types/index.ts`: add `AgentStatus` (`"Paper trading" | "Eligible" | "Live" | "Demoted"`), `AgentStrategy` ({ name, version }), and `Agent` ({ id, name, status, phase, market_mode, last_heartbeat, strategy, watchlist: string[] }); extend `AppStore` with `agent: Agent` + `setAgent`
- [x] 1.2 `src/data/mockAgent.ts`: single mock `Agent` seeded with status `"Paper trading"`, a `phase`/`market_mode` consistent with the frozen contract, a `strategy` name+version, and a `watchlist` of token symbols
- [x] 1.3 `src/features/agent-core/store/createAgentSlice.ts`: seed `mockAgent`, expose `setAgent` (mirror `createSessionSlice`)
- [x] 1.4 `src/store/useAppStore.ts`: compose `createAgentSlice` alongside the existing slices (leave `createSessionSlice` untouched)
- [x] 1.5 acceptance: the store exposes a mock agent with exactly one lifecycle status from {Paper trading, Eligible, Live, Demoted}, a strategy name+version, and a watchlist of token symbols
