import { mockAgent } from "@/data/mockAgent"
import type { Agent } from "@/types"

export const createAgentSlice = (set: any) => ({
  agent: mockAgent as Agent,
  setAgent: (agent: Agent) => set({ agent })
})
