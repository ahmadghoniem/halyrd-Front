import { Badge } from "@/components/ui/badge"
import useAppStore from "@/store/useAppStore"
import React from "react"
import DailyDrawdownCard from "./DailyDrawdownCard"
import EvaluationWindowCard from "./EvaluationWindowCard"
import MaxDrawdownCard from "./MaxDrawdownCard"
import TradeFloorCard from "./TradeFloorCard"

const ObjectivesDashboard: React.FC = () => {
  const activePreset = useAppStore((state) => state.activePreset)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-0.5">
        <span className="text-foreground text-sm font-medium">Objectives</span>
        <Badge variant="secondary">{activePreset}</Badge>
      </div>
      <TradeFloorCard />
      <EvaluationWindowCard />
      <DailyDrawdownCard />
      <MaxDrawdownCard />
    </div>
  )
}

export default ObjectivesDashboard
