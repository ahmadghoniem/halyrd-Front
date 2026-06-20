import { mockTradeData } from "@/data/mockSessionData"
import type { Trade } from "@/types"

export const createTradeSlice = (set: any) => ({
  extractedTrades: mockTradeData as Trade[],
  setExtractedTrades: (trades: Trade[]) => set({ extractedTrades: trades }),

  resetTrades: () => set({ extractedTrades: [] })
})
