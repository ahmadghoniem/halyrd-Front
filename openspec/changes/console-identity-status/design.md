## Context

The header (`src/components/layout/Header.tsx`) currently renders prop-firm
chrome inherited from the rewynd playground: a logo image, a session id
(`#session`), and a capital figure derived from `sessionData.capital`. None
of this is Halyrd agent identity. This change swaps that cluster for agent
identity + lifecycle status, reusing the existing `Badge`/`StatusBadge`
pattern. No live API in this repo — identity fields are read from the store
the same way `sessionData` is today (mock/store-shaped, not hardcoded JSX).

## Goals / Non-Goals

**Goals:** an identity cluster (agent name, strategy name+version, `spot`
chip, lifecycle status badge) in the header; extend `StatusBadge` to the
four agent lifecycle labels; a display-only "Promote to live" signal when
`status === "Eligible"`; a reserved slot for future watchlist badges.

**Non-Goals:** the promote action / force-promote modal (#2b); on-chain
identity (ERC-8004 id, profile URI, bscscan link) (#2a) — only a single
track-record proof-link slot is reserved; watchlist token badges
(`console-watchlist`); spot/futures switching (spot-only, D20);
auto-promotion (off/stubbed, D3).

## Decisions

**1. No new shadcn primitive.** `Badge`, `Separator`, and the existing
`StatusBadge` dot+label convention cover this. The `spot` chip reuses
`Badge` `variant="outline"` (mirrors the muted, non-status chip look used
elsewhere; not a lifecycle status so it does not go through
`StatusBadge`).

**2. Files.**
- `src/types/index.ts` — change `StatusBadgeProps["status"]` from the
  prop-firm union (`"sync" | "funded" | "in-progress" | "failed"`) to the
  agent lifecycle union `"Paper trading" | "Eligible" | "Live" | "Demoted"`.
- `src/components/ui/status-badge.tsx` — update `getStatusConfig` cases to
  the four lifecycle labels; keep the existing dot+label `Badge` shape
  (`<div className="h-2 w-2 rounded-full" />` dot + label text).
- `src/components/layout/Header.tsx` — remove the `rewyndIcon` image, the
  `sessionId`/`capital`-derived `headerText`, and the divider tied to it;
  add an identity cluster: agent name (`text-foreground text-lg
  font-semibold`, mirrors the old `headerText` weight), strategy
  name + version (`text-muted-foreground text-xs`), a `spot` `Badge
  variant="outline"`, the `StatusBadge`, and one reserved `<div>` slot
  (empty, no content) for future watchlist badges. Keep the existing
  `Configuration` button and `ThemeToggleButton` in the right-hand
  cluster unchanged.

**3. Eligible promote signal.** Rendered inline next to `StatusBadge` only
when `status === "Eligible"`. Visually a `Button` (`variant="outline"`,
`size="sm"`, mirrors the `Configuration` button sizing) labeled "Promote
to live" with a lucide `ArrowUpRight` icon, but it is `disabled` (or has
no `onClick`) — it is a signal, not a control, per Architecture D3 (manual
promotion is the only path; auto-promotion stays off) and D4 (eligibility
is computed, not user-triggered). Forward testing (D14: the default mode,
not a gate the user must pass to use the console) is unaffected — the
badge communicates lifecycle phase, it does not gate any console feature.

**4. Track-record proof-link slot.** One inline slot (icon button or text
link placeholder) reserved next to the identity cluster for the
track-record link only (Change #2a wires the href). No bscscan / explorer
link slot is added here — only one proof-link slot total, per scope.

**5. Framework-agnostic.** `Header` already lives outside `src/features`,
but it must not gain new router imports; identity fields come from
`useAppStore` the same way `sessionData` does today.
