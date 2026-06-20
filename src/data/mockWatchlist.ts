import type { WatchlistToken } from "@/types"

// Default top-N=4 at spawn (Architecture 3.5). Logos are placeholders sourced
// from public/cryptochains-icons/ (chain icons), not real BSC token logos.
export const mockWatchlist: WatchlistToken[] = [
  { symbol: "BTC", logoUrl: "/cryptochains-icons/bitcoin.png" },
  { symbol: "ETH", logoUrl: "/cryptochains-icons/ethereum.png" },
  { symbol: "SOL", logoUrl: "/cryptochains-icons/solana.png" },
  { symbol: "SUI", logoUrl: "/cryptochains-icons/sui.png" }
]
