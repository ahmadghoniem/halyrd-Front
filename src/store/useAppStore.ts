import { createAgentSlice } from "@/features/agent-core/store/createAgentSlice"
import { createJournalSlice } from "@/features/agent-journal/store/createJournalSlice"
import { createWatchlistSlice } from "@/features/agent-watchlist/store/createWatchlistSlice"
import { createConfigSlice } from "@/features/challenge-configuration/store/createConfigSlice"
import { createObjectivesSlice } from "@/features/objectives-tracking/store/createObjectivesSlice"
import { createSessionSlice } from "@/features/session-management/store/createSessionSlice"
import { createTradeSlice } from "@/features/trade-history/store/createTradeSlice"
import type { AppStore } from "@/types"
import { create } from "zustand"

const useAppStore = create<AppStore>((set, get) => {
  const initialState = {
    ...createConfigSlice(set, get),
    ...createSessionSlice(set),
    ...createTradeSlice(set),
    ...createObjectivesSlice(set, get),
    ...createAgentSlice(set),
    ...createJournalSlice(set),
    ...createWatchlistSlice(set)
  }

  return initialState
})

export default useAppStore
