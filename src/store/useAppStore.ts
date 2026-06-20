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
    ...createObjectivesSlice(set, get)
  }

  return initialState
})

export default useAppStore
