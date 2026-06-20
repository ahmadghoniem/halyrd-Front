interface Objectives {
  minimumTradingDays: boolean
  minimumProfitableDays: boolean
  profitTarget: boolean
  consistencyRule: boolean
  dailyDrawdown: boolean
  maxDrawdown: boolean
  consistencyRuleBroken: boolean
  maxDailyLossBroken: boolean
  maxDrawdownBroken: boolean
}

const INITIAL_OBJECTIVES: Objectives = {
  minimumTradingDays: false,
  minimumProfitableDays: false,
  profitTarget: false,
  consistencyRule: false,
  dailyDrawdown: false,
  maxDrawdown: false,
  consistencyRuleBroken: false,
  maxDailyLossBroken: false,
  maxDrawdownBroken: false
}

export const createObjectivesSlice = (set: any, get: any) => ({
  objectives: INITIAL_OBJECTIVES,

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

  getChallengeStatus: (): string => {
    const state = get()
    const objectives = state.objectives

    const allObjectivesMet =
      objectives.minimumTradingDays &&
      objectives.minimumProfitableDays &&
      objectives.profitTarget &&
      objectives.consistencyRule &&
      objectives.dailyDrawdown &&
      objectives.maxDrawdown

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
