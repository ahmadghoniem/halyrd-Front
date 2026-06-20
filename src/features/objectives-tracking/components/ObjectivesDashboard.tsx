import React from "react"
import ConsistencyRuleCard from "./ConsistencyRuleCard"
import DailyDrawdownCard from "./DailyDrawdownCard"
import MaxDrawdownCard from "./MaxDrawdownCard"
import MinimumProfitableDaysCard from "./MinimumProfitableDaysCard"
import MinimumTradingDaysCard from "./MinimumTradingDaysCard"
import ProfitTargetCard from "./ProfitTargetCard"

const ObjectivesDashboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-2">
      <ProfitTargetCard />
      <DailyDrawdownCard />
      <MaxDrawdownCard />
      <MinimumTradingDaysCard />
      <MinimumProfitableDaysCard />
      <ConsistencyRuleCard />
    </div>
  )
}

export default ObjectivesDashboard
