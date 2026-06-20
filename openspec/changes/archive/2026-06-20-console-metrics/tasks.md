## 1. Hook — align trades_per_day to the backend

- [x] 1.1 `usePerformanceStats.ts`: compute `tradesPerDay` as closed trades / calendar-window days (first..last trade date span), not `/ uniqueDays`
- [x] 1.2 acceptance: for trades spanning W calendar days, `tradesPerDay` ≈ count / W (not inflated by idle days)

## 2. Feature — trades_per_day card

- [x] 2.1 `TradesPerDayCard.tsx`: compact card (mirror AvgRRCard style) showing the rate as a number + a muted "trades / day" label + an info Tooltip (no sparkline bars yet)
- [x] 2.2 acceptance: the card shows the numeric rate; no R/R value remains

## 3. Integration — swap into the KPI strip

- [x] 3.1 `PerformanceDashboard.tsx`: remove the `AvgRRCard` import + grid cell; render `TradesPerDayCard` in the same `col-span` slot
- [x] 3.2 Delete `AvgRRCard.tsx`
- [x] 3.3 acceptance: KPI strip shows Trades/day where Avg R/R used to be; no Avg R/R card anywhere
