import type { EvaluationPreset } from "@/types"

interface Objectives {
  dailyDrawdown: boolean
  maxDrawdown: boolean
  maxDailyLossBroken: boolean
  maxDrawdownBroken: boolean
}

const INITIAL_OBJECTIVES: Objectives = {
  dailyDrawdown: false,
  maxDrawdown: false,
  maxDailyLossBroken: false,
  maxDrawdownBroken: false
}

interface EvaluationProgress {
  closedTrades: number
  tradeFloor: number
  windowDayElapsed: number
  windowDays: number
  activePreset: EvaluationPreset
}

const INITIAL_EVALUATION_PROGRESS: EvaluationProgress = {
  closedTrades: 6,
  tradeFloor: 10,
  windowDayElapsed: 4,
  windowDays: 14,
  activePreset: "Balanced"
}

export const createObjectivesSlice = (set: any, get: any) => ({
  objectives: INITIAL_OBJECTIVES,
  ...INITIAL_EVALUATION_PROGRESS,

  resetObjectives: () =>
    set({
      objectives: INITIAL_OBJECTIVES
    }),

  updateObjective: (objectiveKey: keyof Objectives, status: boolean) => {
    set((state: any) => ({
      objectives: {
        ...state.objectives,
        [objectiveKey]: status
      }
    }))
  },

  updateBreakingRule: (ruleKey: keyof Objectives, broken: boolean) => {
    set((state: any) => ({
      objectives: {
        ...state.objectives,
        [ruleKey]: broken
      }
    }))
  },

  updateEvaluationProgress: (progress: Partial<EvaluationProgress>) => {
    set((state: any) => ({
      ...state,
      ...progress
    }))
  },

  getChallengeStatus: (): string => {
    const state = get()
    const objectives = state.objectives

    const allObjectivesMet = objectives.dailyDrawdown && objectives.maxDrawdown

    const anyBreakingRulesViolated = objectives.maxDailyLossBroken || objectives.maxDrawdownBroken

    if (allObjectivesMet) {
      return "Funded"
    } else if (anyBreakingRulesViolated) {
      return "failed"
    } else {
      return "in-progress"
    }
  }
})
