## 1. Feature — journal slice + components

- [x] 1.1 `src/types/index.ts`: add `JournalEntryType` and `JournalEntry` ({ id, ts, type, tags[], body, pair? }); extend `AppStore` with `journal: JournalEntry[]` + `prependJournalEntry`
- [x] 1.2 `src/data/mockJournal.ts`: ~8 newest-first entries covering each type, incl. one `risk_veto` (daily_dd/max_dd tag) and one `skip` (liquidity/divergence/stale tag)
- [x] 1.3 `src/features/agent-journal/store/createJournalSlice.ts`: seed `mockJournal`, `prependJournalEntry` (mirror `createSessionSlice`)
- [x] 1.4 `src/store/useAppStore.ts`: compose `createJournalSlice`
- [x] 1.5 `JournalEntryItem.tsx`: row mirroring `DailyRecapItem` tokens; `risk_veto` adds `border-l-2 border-l-destructive bg-accent-danger/30` via `cn()`; type chip Badge (destructive for risk_veto, else secondary); lucide type icon
- [x] 1.6 `AgentJournalFeed.tsx`: Card shell, "Agent Journal" title + `bg-success` live dot, `max-h` body with `overflow-y-auto hide-scrollbar`, empty placeholder
- [x] 1.7 acceptance: journal renders newest-first with tag chips; `risk_veto` row is danger-accented; empty state shows the placeholder

## 2. Integration — wire into the console

- [x] 2.1 `src/app/pages/ConsolePage.tsx`: replace the `DailyRecapView` import and element with `AgentJournalFeed` in the right-rail column
- [x] 2.2 acceptance: console right rail shows the Agent Journal below the objectives block and above the footer; Daily Recap no longer renders
