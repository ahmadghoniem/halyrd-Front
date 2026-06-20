import { mockChallengeConfig } from "@/data/mockSessionData"
import type { ChallengeConfiguration } from "@/types"

export const createConfigSlice = (set: any, get: any) => ({
  config: mockChallengeConfig as ChallengeConfiguration,

  setConfig: (config: ChallengeConfiguration) => set({ config }),

  resetConfig: () => set({ config: mockChallengeConfig }),

  updateChallengeConfig: (newConfig: Partial<ChallengeConfiguration>) => {
    const updatedConfig = { ...get().config, ...newConfig }
    set({ config: updatedConfig })
  }
})
