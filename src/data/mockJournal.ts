import type { JournalEntry } from "@/types"

// Newest-first. Covers every JournalEntryType, incl. one risk_veto and one skip.
export const mockJournal: JournalEntry[] = [
  {
    id: "jrn_0008",
    ts: "2026-06-21T08:40:12Z",
    type: "risk_veto",
    tags: ["daily_dd"],
    body: "Pre-trade veto: order would breach daily drawdown limit. Order blocked.",
    pair: "BTC/USDT"
  },
  {
    id: "jrn_0007",
    ts: "2026-06-21T08:22:05Z",
    type: "trade",
    tags: ["entry"],
    body: "Opened long position, size 0.42, entry 67,140.50.",
    pair: "BTC/USDT"
  },
  {
    id: "jrn_0006",
    ts: "2026-06-21T07:58:41Z",
    type: "skip",
    tags: ["liquidity"],
    body: "Order skipped: insufficient liquidity at quoted depth.",
    pair: "SOL/USDT"
  },
  {
    id: "jrn_0005",
    ts: "2026-06-21T07:30:09Z",
    type: "fill",
    tags: ["exit"],
    body: "Closed short position, pnl +84.20 after fees.",
    pair: "ETH/USDT"
  },
  {
    id: "jrn_0004",
    ts: "2026-06-21T06:55:33Z",
    type: "skip",
    tags: ["divergence"],
    body: "Order skipped: quote divergence exceeded tolerance across venues.",
    pair: "BNB/USDT"
  },
  {
    id: "jrn_0003",
    ts: "2026-06-21T06:12:18Z",
    type: "status",
    tags: ["heartbeat"],
    body: "Agent heartbeat received. Status: Paper trading, phase nominal."
  },
  {
    id: "jrn_0002",
    ts: "2026-06-21T05:47:52Z",
    type: "skip",
    tags: ["stale"],
    body: "Order skipped: quote considered stale, no fresh tick within window.",
    pair: "SOL/USDT"
  },
  {
    id: "jrn_0001",
    ts: "2026-06-21T05:10:00Z",
    type: "note",
    tags: ["session"],
    body: "Evaluation window extended: trade floor not yet met for this cycle."
  }
]
