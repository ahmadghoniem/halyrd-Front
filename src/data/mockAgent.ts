import type { Agent } from "@/types"

export const mockAgent: Agent = {
  id: "agt_8f3c2e1a-9b4d-4f6a-8c2e-1a9b4d4f6a8c",
  name: "Halyrd Agent 01",
  status: "Paper trading",
  phase: "paper",
  market_mode: "spot",
  last_heartbeat: "2026-06-21T08:42:00Z",
  strategy: {
    name: "Mean Reversion Spot",
    version: "1.4.0"
  },
  watchlist: ["BTC", "ETH", "SOL", "BNB"]
}
