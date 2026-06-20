import { mockSessionData } from "@/data/mockSessionData"
import type { Session } from "@/types"

export const createSessionSlice = (set: any) => ({
  sessionData: mockSessionData as Session,
  setSessionData: (sessionData: Session) => set({ sessionData })
})
