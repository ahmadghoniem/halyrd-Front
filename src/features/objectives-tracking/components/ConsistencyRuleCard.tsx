import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateConsistencyRule, cn, formatCurrency } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect, useMemo, useState } from "react"

interface ConsistencyRuleCardProps {
  className?: string
}

const ConsistencyRuleCard: React.FC<ConsistencyRuleCardProps> = ({ className }) => {
  const [showAmounts, setShowAmounts] = useState<boolean>(false)
  const config = useAppStore((state) => state.config) || {}
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const updateObjective = useAppStore((state) => state.updateObjective)
  const updateBreakingRule = useAppStore((state) => state.updateBreakingRule)

  const consistencyRule = config.consistencyRule || 15

  const consistencyData = useMemo(() => {
    try {
      const minTradingDays = config.minTradingDays || 0
      return calculateConsistencyRule(extractedTrades, consistencyRule, minTradingDays)
    } catch (error) {
      console.error("Error calculating consistency rule:", error)
      return {
        isConsistent: true,
        highestDailyPercentage: 0,
        totalProfits: 0,
        message: "Error calculating consistency",
        threshold: consistencyRule,
        scenario: "error" as const
      }
    }
  }, [extractedTrades, consistencyRule, config.minTradingDays])

  useEffect(() => {
    if (consistencyData && consistencyData.scenario !== "error" && extractedTrades.length > 0) {
      const isMet = consistencyData.isConsistent && consistencyData.scenario !== "min_days_not_met"
      const isBroken =
        !consistencyData.isConsistent && consistencyData.scenario !== "min_days_not_met"
      updateObjective("consistencyRule", isMet)
      updateBreakingRule("consistencyRuleBroken", isBroken)
    }
  }, [consistencyData, extractedTrades.length, updateObjective, updateBreakingRule])

  if (consistencyRule === 0) return null

  const threshold = consistencyData.threshold || consistencyRule || 15
  const progressPercentage =
    threshold > 0 ? Math.min(1, (consistencyData.highestDailyPercentage || 0) / threshold) : 0

  if (!consistencyData || typeof consistencyData.highestDailyPercentage === "undefined") {
    return (
      <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
        <CardHeader className="flex items-center justify-between px-2 pb-0">
          <span className="text-xs font-semibold tracking-wide capitalize">Consistency Rule</span>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-muted-foreground text-xs">Loading...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Consistency Rule</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Ensures steady profits by limiting any single day to {consistencyRule}% or less of total
            profits.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className="flex cursor-pointer items-end gap-2 transition-opacity hover:opacity-80"
          onClick={() => setShowAmounts(!showAmounts)}
        >
          <span className="text-foreground text-xl font-semibold">
            {showAmounts
              ? formatCurrency(consistencyData.totalProfits)
              : `${(consistencyData.highestDailyPercentage || 0).toFixed(1)}%`}
          </span>
          <span className="text-muted-foreground text-xl">
            /{" "}
            {showAmounts
              ? formatCurrency(consistencyData.totalProfits)
              : `${(consistencyData.threshold || consistencyRule || 15).toFixed(1)}%`}
          </span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">
          {consistencyData.message || "Loading..."}
        </div>
        <ProgressBar
          progress={progressPercentage}
          height={12}
          filledColor={
            consistencyData.highestDailyPercentage <= threshold ? "bg-success" : "bg-destructive"
          }
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default ConsistencyRuleCard
