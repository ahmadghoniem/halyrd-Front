import React from "react"
import ConsistencyRuleConfigCard from "../features/challenge-configuration/components/ConsistencyRuleConfigCard"
import DrawdownConfigCard from "../features/challenge-configuration/components/DrawdownConfigCard"
import ProfitTargetConfigCard from "../features/challenge-configuration/components/ProfitTargetConfigCard"
import TradingDaysConfigCard from "../features/challenge-configuration/components/TradingDaysConfigCard"

const SettingsDashboard: React.FC = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-2">
        <ProfitTargetConfigCard />
        <DrawdownConfigCard />
        <TradingDaysConfigCard />
        <ConsistencyRuleConfigCard />
      </div>
    </div>
  )
}

export default SettingsDashboard
