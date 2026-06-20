# Halyrd Redesign — Screens & Components

> Prerequisites: `00-BRIEF.md` + `01-IA.md`. The build spec. Token refs
> (`{colors.*}`, `{typography.*}`) resolve in `DESIGN.md`. Compose from the
> vocabulary below before inventing patterns.

## 0. Component vocabulary
`StatusBadge` · `Sidebar` · `Card` / `Card Plain` · `Tabs` · `Table` /
`Data Table` / `Table Row` / `Table Cell` / `Table Column Header` · `Progress` ·
`Dialog` / `Modal/Center` · `Badge/*` · `Button/*` · `Input/*` · `Select` ·
`Switch` · `Combobox`.

Aim for tight metric cards and calm rows — high data density.

## 1. The Console

### 1a. Always-on top zone
- **Header**: left = agent name · separator · **StatusBadge** (phase-driven);
  right = heartbeat · connection state. Compact **Identity card** here (§1f).
- **Equity-curve card**: indigo line + fading gradient, HWM line in
  `{colors.marker-hwm}`, promotion/demotion markers, faint paper-vs-live shading.
  The hero — give it room.
- **KPI strip** (§1b) and **objective bars**: one row per evaluation rule, a
  `Progress` fill mapped to meaning (indigo neutral / green hit / crimson at-risk).

### 1b. KPI strip
`Net return · Max drawdown · Expectancy · Trades/day · Win rate · Return/DD ·
Sharpe · Sortino · Profit Factor · Capital Efficiency · Risk Utilization`.
All in `{typography.metric}`, tabular figures.
**Color**: green/red only for P&L-direction metrics (Net return, Max drawdown,
Expectancy). Structural metrics stay neutral unless one crosses a risk threshold.

### 1c. Tabs
`Tabs`: `Overview · Trades · Journal · Risk`. Overview (default) = compact
summary: equity, KPIs, objectives, latest 3 journal entries, latest 3 trades,
risk headroom.

### 1d. Trades tab
`Table`. Columns: `Time · Pair · Side · Size · Entry · Exit · PnL · Fees · Hold ·
Risk % · Strategy Version · Confidence · Phase`.
- PnL cell colored `{colors.success}` / `{colors.danger}` — never a raw PnL
  without its semantic color.
- Risk %, duration, timestamp = `{colors.muted-foreground}`.
- `Phase` tags each fill paper vs live. Row hover → `{colors.trade-row-hover}`.

### 1e. Journal tab
Reverse-chronological feed of `journal-entry` cards — the agent reasoning log.
Tag chip: `EXECUTED · SKIPPED · RISK · PROMOTION · DEMOTION`. Neutral except
`RISK`/`DEMOTION` (accent-danger) and `PROMOTION` (accent-success).

### 1f. Identity card
Compact card in the header: agent name, ERC-8004 token ID, profile URI, BSCScan
link, track-record link — machine strings in `{typography.mono}`. No
testnet/mainnet dual messaging. One primary CTA max.

### 1g. Risk tab — two columns, never merged
- **Policy** (Risk Engine): blocks **Active config · Last vetoes**. Vetoes read
  as crimson risk events.
- **Physics** (TWAK guardrails): blocks **Guardrails · Blocked orders**
  (allowlist, per-trade cap, daily cap, slippage bound, kill-switch state).
- **Blocked-orders** chips: `risk_veto` · `twak_block` · `quote_rejected`.
- **Kill switch**: type-to-confirm in a `Modal/Center` — one of the only places
  a floating shadow is allowed.

## 2. Strategy Research — 3-panel workspace
Disciplined 3-panel layout. **Mode-walled throughout** — `DESIGN.md` §Research Mode.

- **Left — navigation**: Research Sessions · Saved Conversations · Generated
  Strategies.
- **Center — research surface**: conversation thread + reasoning + generation.
  - **`suggestion-card`**: title · rationale · exact DSL change · flaw targeted ·
    type tag (`ROBUSTNESS / FREQUENCY / RISK`). Dashed hypothetical border. A
    hypothesis, never a promise.
  - **Watchlist selection** (before generation): `Forex Majors · Crypto Majors ·
    Crypto Momentum · US Equities · Custom` via `Select`/segmented control.
- **Right — versions + config**: `VersionList` (`V-v7 … V-v4`), `ConfigPanel`,
  and a generated-files list (`strategy.yaml · risk-model.ts ·
  execution-rules.md · signal-definition.json`).
- **Step flow** (`step-indicator`): `market_mode → author_spec → import_candles →
  backtest → report → prove-it → create_agent`. Active step fills
  `{colors.brand-muted}`. Progress is **per-step**, never one global ring.

## 3. Backtesting
Validation surface downstream of Research, still mode-walled.

- **Presets**: `Conservative · Balanced · Aggressive · Custom`.
- **Risk-control fields**: `Max drawdown · Daily drawdown · Evaluation window ·
  Trade floor · Max consecutive losses · Sharpe · Sortino · Profit Factor ·
  Trade Count · Asset Universe`.
- **Report pane** (`ReportPane`: header, KPI grid, gate row, attempts):
  - KPI numbers render **neutral grayscale + indigo only**.
  - Gate chips (pass/advisory) use **indigo/neutral, never emerald**. OOS-too-small
    is a neutral message, not a red number.
- Persistent `HYPOTHETICAL` badge on the screen.
- **Promote** → confirm `Modal` ("Switch to real capital on BSC"). The hand-off
  from indigo agency to green LIVE.

## 4. Demotion & destructive states (global)
- **Demotion** is dramatized: full-width `alert-banner-demotion` naming the
  breached rule + a matching journal line. Badge flips to `DEMOTED` + `PAPER`
  sub-pill.
- **Promote / demote / kill** all confirm via `Modal`; kill is type-to-confirm.

## 5. Per-screen self-check
- [ ] **Color contract**: every green/red/amber = P&L/outcome/phase; other
      accents indigo.
- [ ] **Mode wall**: research/backtest are dashed-indigo, carry `HYPOTHETICAL`,
      zero live P&L emerald/crimson.
- [ ] **Phase badge** correct (PAPER indigo / ELIGIBLE green-outline / LIVE
      green-fill / DEMOTED amber+crimson).
- [ ] **Numbers** tabular; machine strings JetBrains Mono.
- [ ] **Elevation** via luminosity; shadow only on modals/kill dialog.
- [ ] **Risk desk** two columns (Policy | Physics), not merged.
- [ ] **No drift**: no neon, glass, blobs, emoji-UI, candy P&L.
- [ ] Spacing on the 8/16/24px rhythm; corners ≤ `{rounded.xl}` (12px).
- [ ] Composed from the vocabulary; no Fleet, no standalone routes.
