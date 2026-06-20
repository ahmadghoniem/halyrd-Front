## Context

Display-only slice that adds a watchlist avatar group to the console identity
area (next to the agent/strategy name in `Header.tsx`). Builds against a mock
fixture + Zustand slice (no live API in this repo). No existing avatar-group
pattern exists in `src/components/ui`; the shadcn `avatar` primitive is not
installed.

## Goals / Non-Goals

**Goals:** an overlapping circular avatar group of the agent's 3–5 watchlist
token logos in the identity area; truncate beyond a display cap with a `+N`
chip; reserve a disabled "+" avatar as the future picker entry point; a
portable, framework-agnostic feature component fed by a Zustand slice.

**Non-Goals:** the picker panel; `PUT …/watchlist`; live/real per-token BSC
logos; re-picking the watchlist mid-challenge; any interaction on the reserved
"+" avatar (no click handler wired).

## Decisions

**1. New shadcn primitive required.** `avatar` is not present in
`src/components/ui`. It must be added via `npx shadcn@latest add avatar`
before the feature component can be built (Phase 1 in tasks.md). The
project's registry `base` (`base` vs `radix`) is not pinned in
`components.json` today — verify it via `npx shadcn info` at build time per
`.claude/skills/shadcn/rules/base-vs-radix.md` and adjust composition
(`asChild` for radix vs `render` for base) accordingly. This design assumes
the radix variant (`@radix-ui/react-avatar`), consistent with every other
installed primitive in `src/types/index.ts` (`@radix-ui/react-*` imports).

**2. Placeholder token logos.** `public/cryptochains-icons/` contains only
chain icons (`bitcoin.png`, `ethereum.png`, `polygon.png`, `solana.png`,
`sui.png`, `base.png`) — not BSC token logos. The mock fixture maps each
watchlist entry's `symbol` to one of these chain icons as a stand-in image.
This is explicitly a placeholder; swapping in real per-token logos is a later
slice and requires no shape change to `WatchlistToken` (`logoUrl` stays a
plain string path).

**3. Files.**
- `src/types/index.ts` — add `WatchlistToken` (`{ symbol, logoUrl }`) and
  extend `AppStore` with `watchlist: WatchlistToken[]`.
- `src/data/mockWatchlist.ts` — 4 entries (default top-N=4 per Architecture
  3.5), each `symbol` mapped to one `public/cryptochains-icons/*.png` path.
- `src/features/agent-watchlist/store/createWatchlistSlice.ts` — seeds
  `mockWatchlist` (mirrors `createSessionSlice`'s seed-on-init shape).
- `src/features/agent-watchlist/components/AgentWatchlistGroup.tsx` — renders
  the overlapping `Avatar` list, the `+N` chip (only if
  `watchlist.length > DISPLAY_CAP`), and the trailing reserved "+" avatar.
- `src/store/useAppStore.ts` — compose `createWatchlistSlice`.
- `src/components/layout/Header.tsx` — render `<AgentWatchlistGroup />` in the
  identity area, after the existing session-id/capital text and the
  `bg-border/50` vertical divider.

**4. Tokens / variants.** `Avatar` / `AvatarImage` / `AvatarFallback` from the
newly-added primitive, sized `h-7 w-7` to fit the existing `h-8` header row.
Overlap via negative margin (`-ml-2` on all but the first avatar, matching the
common shadcn avatar-group idiom) plus `ring-2 ring-card` so overlapping edges
read as separate circles against `bg-card` (the Header's existing
background). `AvatarFallback` shows the token symbol's first letter
(uppercase) for any image load failure — no new token, reuses `bg-muted` /
`text-muted-foreground` defaults from the primitive. The `+N` chip reuses
`Badge` `variant="secondary"`, sized to match the avatar circle
(`h-7 w-7 rounded-full p-0 justify-center`), not a rectangular badge. The
reserved "+" avatar is a `div` (not `Avatar`, since it never holds an image)
styled `border border-dashed border-border bg-transparent text-muted-foreground`,
containing a lucide `Plus` icon, with no `onClick` — purely a visual
placeholder for the future picker entry point.

**5. Display cap.** `DISPLAY_CAP = 5` (the upper bound of the 3–5 watchlist
size per Architecture 3.5). Since the mock fixture seeds exactly 4 entries,
the `+N` chip does not render in the default fixture; the component still
implements the truncation branch so it activates correctly once a real
watchlist exceeds 5.

**6. Framework-agnostic.** `AgentWatchlistGroup` takes no router import; data
via `useAppStore` only — ports 1:1 into apps/dashboard later. `Header.tsx`
(the integration point) is layout, not feature code, and may stay
framework-adjacent as it already is today.
