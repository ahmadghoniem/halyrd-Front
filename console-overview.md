# Halyrd — Console Screen Overview

> A walkthrough of every element on the Console (the `/` dashboard): what it is, the
> purpose it serves, and the product story behind it. Written to be screenshotted and
> annotated (each item has a stable number for callouts) and handed to other people and
> models for feedback.

---

## 0. What Halyrd is (the one-paragraph story)

Halyrd is a **self-custodial AI trading agent**. It paper-trades live crypto markets under a
**strict, pre-trade risk policy**, builds an **honest track record** proving its discipline,
and only then **graduates to trading real funds on BSC** — with the signing keys never leaving
the user's machine. Two principles drive the whole product and therefore the whole screen:

1. **"The Risk Engine is the product."** Every order passes a policy layer that can *veto* it.
   Those vetoes are not hidden — they are surfaced in the journal so the user can *watch* the
   agent exercise discipline. Trust is earned by being observable.
2. **Honest paper fills.** Paper trades fill from a *verified executable quote* (with pessimistic
   slippage + real fees + gas), never a flattering mid price — so the paper track record carries
   over to live trading without surprises.

**The Console exists to answer one question:** *Is this agent behaving within its risk policy,
and has it earned enough evidence to be trusted with real money?* Every element below serves
that decision.

---

## 1. Legend (state tags used throughout)

| Tag | Meaning |
|-----|---------|
| ✅ **Built** | Exists in the current code today |
| 🔵 **Target — now** | In scope for the current build-out (this evolution) |
| 🟡 **Deferred — #2a** | On-chain identity slice (ERC-8004) — designed-for, not built |
| 🟡 **Deferred — #2b** | Live-execution slice (promote/demote/kill, TWAK physics) — designed-for, not built |
| ❌ **Removed** | Prop-firm-era element with no Halyrd meaning — being retired |

> **Heritage note.** This dashboard began life as a prop-firm *challenge tracker* (codebase name
> `rewynd`). It is being re-pointed at the Halyrd agent. A few items below are marked **❌ Removed**
> because they encode prop-firm rules Halyrd does **not** enforce (e.g. a fixed profit target, a
> consistency rule). Knowing this prevents reviewers from "fixing" things that are intentionally gone.

---

## 2. Layout map (annotation index)

```
+------------+-------------------------------------------------------------+
|            |  HEADER / IDENTITY BAR                                       |
|  SIDEBAR   |  (5) agent · (6) strategy · (7) watchlist · (8) status ...   |
|  (1)(2)    +-----------------------------------+-------------------------+
|  (3)(4)    |  LEFT COLUMN  (~75%)               |  RIGHT RAIL  (~25%)      |
|            |  (12) KPI strip                    |  (15) Evaluation panel  |
|            |  (13) Equity curve                 |  (16) Agent Journal     |
|            |  (14) Trade history                |  (17) Footer            |
+------------+-----------------------------------+-------------------------+
```

Top-level items are numbered `1…17`; dense areas (KPI strip, Evaluation panel) use
letters (`12a`, `15b`, …). Reading order: sidebar → header → left column → right rail.

Files: shell `src/app/AppShell.tsx`, page `src/app/pages/ConsolePage.tsx`,
grid `grid-cols-[75%_25%]`.

---

## 3. Sidebar — `src/components/layout/Sidebar.tsx` ✅

Persistent left navigation. Collapses to icons on the agent screen; expands on
research/backtest. The agent zone is meant to be focused, so it defaults collapsed here.

**(1) App mark / logo** ✅ — Halyrd identity; anchors the product.

**(2) Primary nav** ✅ — three zones:
- **Console** (`/`) — this screen: the live agent.
- **Strategy Research** (`/research`) — stub today; where strategies are authored/inspected.
- **Backtesting** (`/backtest`) — stub today; where a strategy is proven on history before it
  ever forward-tests.

*Story:* the nav encodes the product's lifecycle left-to-right — *research a strategy → backtest
it → run it live on the console.* The Console is the destination, which is why it's the index route.

**(3) Health indicators** ✅ — API latency + BSC RPC block height, each with a status dot.
*Story:* a self-custodial agent runs locally against a chain node; the user needs at-a-glance
confidence that both the API and the chain feed are alive. (Currently mocked — `TODO: wire to
live health`.)

**(4) Collapse toggle** ✅ — expand/collapse the rail.

---

## 4. Header / Identity bar — `src/components/layout/Header.tsx`

Today this shows a Rewynd icon + a session id + capital (e.g. `#1234ABCD — $100K`). Those are
**❌ Removed** as redundant: balance and realized PnL already tell you the capital, and a
"session id" is prop-firm framing. The header is being rebuilt into an **agent identity cluster**
— *who is this agent, what is it running, and what state is it in.*

**(5) Agent identity** 🔵 — the agent's name (e.g. `Halyrd-α`). The header's anchor: you are
looking at *one* agent. (The data model is fleet-shaped — every record carries an `agent_id` —
but a single agent is seeded for now, addressed at `/agents/current`.)

**(6) Strategy + version + market-mode chip** 🔵 — the strategy the agent is *following*, with
its config version (e.g. `mean-reversion v2`) and a small **`spot`** chip.
*Story:* the agent is only as good as the strategy delegated to it; every parameter set is a
*versioned candidate* with its own track record ("selection by evidence"). Market mode is
`spot` for now (futures deferred), so the chip is informative, low-prominence — not a focal point.
*Source:* `GET /agents/current` (`market_mode`) + config versions.

**(7) Watchlist token avatars** 🔵 — the 3–5 tokens this agent is allowed to trade, shown as
overlapping circular logos. **Display-only** (the universe is fixed for the duration of a run; an
edit/re-pick flow is deferred).
*Story:* at spawn, a backend script ranks liquid tokens (vs USDT) and the user picks 3–5; that
choice is part of the versioned config and bounds everything the agent can touch. Showing it in
the header keeps the agent's "universe" always visible.
*Assets:* logos in `public/cryptochains-icons/`. *Source:* config `watchlist`.

**(8) Lifecycle status badge** 🔵 (+ promote CTA 🟡 #2b) — the agent's **single** current state.
It is never two states at once; it moves along one track:

> **Paper trading → Eligible → Live → Demoted**

- **Paper trading** — the default and safe mode: the chosen strategy on *live* data with
  *simulated* execution. It is **not a gate** — the user may go live anytime; paper just
  accumulates honest evidence.
- **Eligible** — paper criteria met (see §6.15); the agent is *promotable*. This is where the
  badge offers a **Promote to live** action (the *display* of eligibility is in scope now; the
  promote *action* lands with live execution).
- **Live** — trading real funds on BSC via local signing.
- **Demoted** — was live, breached a hard limit, and self-demoted back to paper; stays there
  until the user explicitly re-approves.

*Story:* this badge is the spine of the whole product narrative — *prove it on paper, earn the
right to go live, and if it stumbles live it demotes itself rather than blowing up.* "Paper
trading" (not "forward testing") is the chosen label because the agent is *acting on its own*.

**(9) Configuration toggle** ✅ — swaps the right-rail evaluation panel for a settings/config view.

**(10) Theme toggle** ✅ — light/dark (full token set defined for both).

**(11) Kill switch** 🟡 #2b — a destructive "revoke signing session" control, rendered **only when
Live**, top-right, behind a typed-confirmation prompt (never immediate).
*Story:* the self-custody answer to "what if it goes rogue?" — one click revokes the agent's TWAK
session and it *physically cannot sign* another transaction. Meaningless on paper (nothing to
kill), so it's hidden until live.

---

## 5. Left column — performance & history

### (12) KPI strip — `src/features/performance-metrics/` ✅ (re-pointed 🔵)

The at-a-glance scorecard. Halyrd defines **one canonical `Metrics` shape** used by both the live
dashboard and any backtest report card, so hypothetical and real results are held to the *same
yardstick*. The six canonical fields are `net_return_pct`, `max_drawdown_pct`, `expectancy`,
`trades_per_day`, `win_rate`, `ratio_avg_win_loss`.

The current cards already cover most of these; the re-point is **surgical**, not a rebuild:

| # | Card | Field | Note |
|---|------|-------|------|
| **12a** | Balance & Realized PnL | `net_return_pct` | ✅ realized PnL % over starting balance |
| **12b** | Win Rate (radial gauge) | `win_rate` | ✅ radial won/loss/breakeven gauge |
| **12c** | Expectancy | `expectancy` | ✅ avg PnL per trade — the honest "edge" number |
| **12d** | Profit Factor | — | ✅ extra (kept; legit trading metric) |
| **12e** | Average Win / Max Consec. Wins | — | ✅ inputs to the win/loss ratio |
| **12f** | Average Loss / Max Consec. Losses | `ratio_avg_win_loss` | 🔵 ratio reshaped from avg-win ÷ avg-loss (already computed) |
| **12g** | **Trades / day** | `trades_per_day` | 🔵 **replaces** the old "Avg R/R" card |
| **12h** | Current Streak | — | ✅ extra (relates to the consecutive-loss limit) |

*Two deliberate changes (story):*
- **Avg R/R → Trades / day.** The old "Avg R/R" used a *planned* reward:risk from a stop-loss —
  a prop-firm concept. Halyrd is **spot mean-reversion**: exits are signal-based, not fixed
  stop/target, so planned R/R is meaningless. The honest spot equivalent is **`ratio_avg_win_loss`**
  (realized avg win ÷ avg loss), folded in next to the Average Win/Loss cards where its inputs
  already live. The freed slot shows **`trades_per_day`** — activity rhythm (Halyrd targets ~1–2/day).
  It is **displayed, never gated** (the app is capital-agnostic; activity is the user's concern,
  never a built-in block).
- *Planned viz for Trades / day:* a compact number plus either a 7-day mini bar series (activity
  rhythm) or a soft-band indicator (healthy ≈ 1–2/day) — chosen to echo the Win-Rate gauge without
  implying a hard threshold.

*Source:* `Metrics` lives on `GET /agents/current/evaluation`; live deltas via the `snapshot`/
`trade` WS stream.

### (13) Equity curve — `src/features/performance-chart/` ✅ (phase-aware 🔵)

The agent's equity over time — the headline proof of whether it's actually making money.
*Planned story:* the curve is **phase-aware**. The **paper** portion renders *desaturated /
dashed* (it was only simulated), and the **live** portion renders in full color, solid — with a
**promotion marker** at the transition. The grayscale-before-promotion reads instantly as *"this
history was practice; this part is real money."* (No high-water-mark marker — it was never part
of the design.)
*Source:* `GET /agents/current/equity` → `EquitySnapshot[] { ts, equity, phase, dd_from_peak }`;
live append via the `snapshot` WS event.

### (14) Trade history — `src/features/trade-history/` ✅

The ledger of closed trades (pair, side, size, entry/exit, PnL, fees, hold time, risk %, phase).
*Story:* the auditable record behind the KPIs and the equity curve. Because fills are honest
(verified quote + slippage + fees), this ledger is the credible evidence a track record is built
on. *Source:* `GET /agents/current/trades`; live via the `trade` WS event.

---

## 6. Right rail — evaluation & narrative

### (15) Evaluation panel — `src/features/objectives-tracking/` ✅ (reframed 🔵)

This panel answers *"how close is the agent to being trustworthy, and is it inside its risk
limits?"* Halyrd's eligibility model is **evidence, not a checklist** — it's a *signal*, not a
locked door (the user can go live anytime). An agent becomes **Eligible** when, over its
evaluation window, it has: **(a)** positive expectancy after fees, **(b)** at least the *trade
floor* of closed trades, and **(c)** no max-drawdown breach.

Reframed contents:

- **(15a) Trade floor** 🔵 — *the one genuinely new item.* Progress toward the minimum number of
  closed trades (e.g. `8 / 10`). This is the **real gate**: below the floor, expectancy is just
  noise, so the agent stays "Evaluating — not enough trades yet" no matter how good the few trades
  look. Presented as the panel's lead indicator.
- **(15b) Evaluation window** 🔵 — day *X of N* (e.g. `Day 4 / 7`), and it **extends** if the floor
  isn't met in time. **Replaces** the prop-firm "minimum profitable days" / "minimum trading days."
- **(15c) Max drawdown guard** — current drawdown vs the hard ceiling (headroom). A breach is the
  *one* true hard fail (it demotes a live agent). Lives here as a guard reading. *(Also visible in
  the KPI strip as `max_drawdown_pct`.)*
- **(15d) Daily drawdown** — intra-day loss vs the daily limit; a breach pauses live trading for
  the day.
- **(15e) Max consecutive losses** — current streak vs the cap. *Note:* this is a **stand-aside
  veto** (circuit-breaker), **not** an eligibility criterion — it pauses new entries, it doesn't
  decide trustworthiness.
- **(15f) Preset chip** 🔵 — which evaluation preset is active: **Conservative / Balanced /
  Aggressive / Custom**. The preset sets every threshold above (its values are internally coherent
  so a novice can't, say, set a daily cap looser than the max cap).

| Preset | Max DD | Daily DD | Window | Trade floor | Max consec. losses |
|--------|--------|----------|--------|-------------|--------------------|
| Conservative | 15% | 5% | 14 d | 15 | 3 |
| Balanced (default) | 20% | 8% | 7 d | 10 | 4 |
| Aggressive | 25% | 12% | 5 d | 8 | 5 |

**❌ Removed from this panel:** **Profit Target** (Halyrd has *no fixed profit-% target* —
eligibility is expectancy-based) and **Consistency Rule** (not enforced by Halyrd's risk engine).
*Story:* the profitability *definition* is constant across every preset and mode — *positive
expectancy after fees, gated by the trade floor, no max-DD breach.* Presets only move thresholds;
they never redefine what "profitable" means. That constancy is what makes track records comparable
across agents and meaningful on-chain.

*Source:* `GET /agents/current/evaluation` (`state, objectives[], window_days_elapsed,
trade_floor, eligible, metrics`) and `GET /agents/current/risk/objectives`.

### (16) Agent Journal — `src/features/daily-recap/` → **replaced** 🔵

A live, reverse-chronological feed of the agent's narrated activity: fills, skips, status changes
— and most importantly **risk vetoes**. Each entry carries a timestamp, a type, tag chips, and a
short body. Veto / rejection lines are visually flashed (an accent border) to stand out.
*Story:* **this is where "the Risk Engine is the product" becomes visible.** When the policy layer
blocks an order (drawdown/streak limit) or the quote layer skips one (divergence / stale /
insufficient liquidity), it writes a journal line naming the rule that fired. The journal is the
single surface where a user *watches the agent exercise discipline* — the trust-earning artifact.
It **replaces** the prop-firm "Daily Recap" (a P&L digest with no agent narrative).
*Source:* `GET /agents/current/journal` → `{ entries[] { ts, type, tags[], body } }`; live via the
`journal_entry` and `risk_veto` WS events. (Blocked orders/rejections are journal entries, not a
separate panel.)

### (17) Footer — `src/components/layout/Footer.tsx` ✅

Secondary links / meta. Low priority.

---

## 7. The agent lifecycle (the through-line)

```
   Paper trading --(criteria met)--> Eligible --(user promotes)--> Live
        ^                                                            |
        |                                                            | (hard breach)
        +-------------------- Demoted <-------------------------------+
                        (user must re-approve to go live again)
```

- **Paper trading** is the default and is *not* a gate (D14).
- **Eligible** = a *signal* (expectancy + trade floor + no breach), surfaced on the status badge.
- **Promotion is manual** by default (auto-promotion is a stubbed, post-hackathon flag).
- **Demotion is automatic** on a hard breach: daily-DD breach → live paused until next UTC day
  (keeps paper-trading, badged Paper); max-DD breach → demote to paper until the user re-approves.
  Both write a journal entry naming the rule.

Every status transition also arrives over the `status_change` WS event and is narrated in the
journal — so the lifecycle is always both *labeled* (badge) and *explained* (journal).

---

## 8. What is intentionally NOT on this screen (so reviewers don't add it back)

- **Profit target, consistency rule, minimum profitable/trading days** — prop-firm rules Halyrd
  does not enforce (replaced by trade floor + evaluation window). ❌
- **High-water-mark marker** on the equity curve — never part of the design.
- **On-chain identity** (ERC-8004 token id, profile URI, bscscan/track-record link) — designed-for,
  deferred to the identity slice (#2a). A single track-record link is planned, not a separate
  bscscan button.
- **Live-only surfaces** — kill switch, promote/demote *actions*, and TWAK "physics" guardrails
  (token allowlist, per-trade cap, daily cap, slippage guard) and their `twak_block` events. These
  belong to the live-execution slice (#2b); on paper they have nothing to act on.
- **Other zones** — research, backtest builder, fleet/multi-agent, strategy version history UI.

---

## 9. Design language (for visual feedback)

- **Tokens only** (`src/index.css`): semantic CSS variables for both light/dark — `--success`,
  `--danger`, `--profitable`, `--accent-success`/`--accent-danger`, `--primary` (violet),
  `--muted-foreground`, etc. No raw hex / no manual `dark:` overrides.
- **Components:** shadcn/ui (new-york style) over Radix; `Card` / `Badge` / `Separator` / `Tooltip`
  / Recharts. Icons from **lucide-react** only.
- **Type:** Satoshi. **Spacing:** standard Tailwind scale. **Desktop-only** (no mobile/responsive
  scope).
- **Feel we're going for:** a calm, dense, operational "mission control" — information-rich but
  legible, where risk events are the things that visually interrupt.

---

## 10. Questions we'd value feedback on

1. Does the **agent lifecycle badge** (one state at a time, with Eligible as the promotable state)
   read clearly, or is "Eligible" too subtle a cue that the user can now act?
2. Is the **Evaluation panel** the right home for trustworthiness evidence, or should the trade
   floor / window live closer to the equity curve?
3. Is folding **blocked orders / rejections into the journal** (vs a dedicated risk panel) the
   right call for observability?
4. For **Trades / day**, is a soft-band gauge or a 7-day mini-bar the clearer, less-misleading viz
   (given it must never look like a gate)?
5. Does the **grayscale-paper → color-live** equity treatment communicate the paper-vs-real
   distinction at a glance?

---

*This document describes the target Console design grounded in the Halyrd product spec. Items
tagged ✅ exist today; 🔵 are the in-progress evolution; 🟡 are designed-for but deferred.*
