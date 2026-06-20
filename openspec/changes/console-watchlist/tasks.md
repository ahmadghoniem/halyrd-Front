## 1. Primitives — shadcn avatar

- [x] 1.1 Run `npx shadcn info` to confirm the registry `base` (`base` vs `radix`); run `npx shadcn@latest add avatar`
- [x] 1.2 acceptance: `src/components/ui/avatar.tsx` exists and exports `Avatar`, `AvatarImage`, `AvatarFallback`

## 2. Feature — watchlist slice + AvatarGroup component

- [x] 2.1 `src/types/index.ts`: add `WatchlistToken` ({ symbol, logoUrl }); extend `AppStore` with `watchlist: WatchlistToken[]`
- [x] 2.2 `src/data/mockWatchlist.ts`: 4 entries (default top-N=4), each `symbol` mapped to a `public/cryptochains-icons/*.png` placeholder logo
- [x] 2.3 `src/features/agent-watchlist/store/createWatchlistSlice.ts`: seed `mockWatchlist` (mirror `createSessionSlice`)
- [x] 2.4 `src/store/useAppStore.ts`: compose `createWatchlistSlice`
- [x] 2.5 `AgentWatchlistGroup.tsx`: overlapping `Avatar`/`AvatarImage`/`AvatarFallback` list (`-ml-2 ring-2 ring-card`), `+N` chip (`Badge` `secondary`, circular) shown only when `watchlist.length > DISPLAY_CAP`, trailing dotted-border transparent "+" avatar (lucide `Plus`, no `onClick`)
- [x] 2.6 acceptance: rendering `AgentWatchlistGroup` standalone with the mock watchlist shows 4 overlapping token avatars, no `+N` chip, and a trailing dashed "+" avatar that does nothing on click

## 3. Integration — place in the header identity area

- [x] 3.1 `src/components/layout/Header.tsx`: render `<AgentWatchlistGroup />` in the identity area next to the session/strategy text, after the existing vertical divider
- [x] 3.2 acceptance: the console header shows the watchlist avatar group beside the agent identity text; with a watchlist longer than 5 entries (manually seeded) the `+N` chip appears and overflow avatars are hidden
