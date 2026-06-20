## Context

First visible slice of the agent console. Builds against a mock fixture + Zustand
slice (no live API in this repo). Mirrors the closest existing feed pattern,
`DailyRecapView` / `DailyRecapItem`, and reuses installed primitives only.

## Goals / Non-Goals

**Goals:** a newest-first journal feed of `JournalEntry` items with tag chips and
veto/skip emphasis; replace `DailyRecapView` in the console right rail; a portable,
framework-agnostic feature component fed by a Zustand slice.

**Non-Goals:** live WebSocket; pagination/virtualization; promote/demote/kill
surfaces (#2b); editing or filtering the feed.

## Decisions

**1. No new shadcn primitive.** `Card` family, `Badge` (incl. `destructive`/
`secondary` variants), and `Separator` already exist. The scroll body uses the
existing `.hide-scrollbar` utility (src/index.css) + `overflow-y-auto`.

**2. Files.**
- `src/types/index.ts` — add `JournalEntryType` and `JournalEntry`
  ({ id, ts, type, tags[], body, pair? }), and extend `AppStore` with
  `journal: JournalEntry[]` + `prependJournalEntry`.
- `src/data/mockJournal.ts` — ~8 newest-first entries covering each type, incl.
  one `risk_veto` (tag `daily_dd`/`max_dd`) and one `skip` (tag
  `liquidity`/`divergence`/`stale`).
- `src/features/agent-journal/store/createJournalSlice.ts` — mirrors
  `createSessionSlice`; seeds `mockJournal`.
- `src/features/agent-journal/components/JournalEntryItem.tsx` — one entry row.
- `src/features/agent-journal/components/AgentJournalFeed.tsx` — Card shell + list.
- `src/store/useAppStore.ts` — compose `createJournalSlice`.
- `src/app/pages/ConsolePage.tsx` — swap `DailyRecapView` -> `AgentJournalFeed`.

**3. Tokens / variants.** Item container mirrors `DailyRecapItem`
(`rounded-lg border border-border bg-muted/30 p-2`). `risk_veto` adds (via `cn()`)
`border-l-2 border-l-destructive bg-accent-danger/30`. Type chip = `Badge`
variant `destructive` for `risk_veto`, else `secondary`. Live dot = the
`bg-success` idiom from `Sidebar`. Type icons (lucide): `risk_veto` ShieldAlert,
`skip` Ban, `fill`/`trade` ArrowLeftRight, `status` Activity, `note` FileText.

**4. Framework-agnostic.** No react-router imports in the feature; data via
`useAppStore` only — ports 1:1 into apps/dashboard later.
