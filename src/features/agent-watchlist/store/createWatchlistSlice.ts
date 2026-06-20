import { mockWatchlist } from "@/data/mockWatchlist"
import type { WatchlistToken } from "@/types"

export const createWatchlistSlice = (set: any) => ({
  watchlist: mockWatchlist as WatchlistToken[],
  setWatchlist: (watchlist: WatchlistToken[]) => set({ watchlist })
})
