import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateDailyDrawdownMetrics, cn, formatCurrency } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect, useState } from "react"

interface DailyDrawdownCardProps {
  className?: string
}

const DailyDrawdownCard: React.FC<DailyDrawdownCardProps> = ({ className }) => {
  const [showAmounts, setShowAmounts] = useState<boolean>(false)
  const [showEquityLimit, setShowEquityLimit] = useState<boolean>(true)
  const config = useAppStore((state) => state.config) || {}
  const sessionData = useAppStore((state) => state.sessionData) || { capital: 0, balance: 0 }
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const updateObjective = useAppStore((state) => state.updateObjective)
  const updateBreakingRule = useAppStore((state) => state.updateBreakingRule)

  const dailyDrawdown = config.dailyDrawdown ?? 2
  const initialCapital = sessionData.capital || 0

  const {
    dailyDrawdownUsed = 0,
    dailyDrawdownProgress = 0,
    dailyDrawdownAmount = 0,
    dailyDrawdownTargetAmount = 0,
    currentDayStartBalance = initialCapital,
    dailyLossEquityLimit = initialCapital
  } = initialCapital && dailyDrawdown && extractedTrades.length
    ? calculateDailyDrawdownMetrics(extractedTrades, initialCapital, dailyDrawdown)
    : {}

  useEffect(() => {
    if (dailyDrawdown > 0 && extractedTrades.length > 0 && initialCapital > 0) {
      updateObjective("dailyDrawdown", dailyDrawdownUsed < dailyDrawdown)
      updateBreakingRule("maxDailyLossBroken", dailyDrawdownUsed >= dailyDrawdown)
    }
  }, [
    dailyDrawdownUsed,
    dailyDrawdown,
    extractedTrades.length,
    initialCapital,
    updateObjective,
    updateBreakingRule
  ])

  if (!dailyDrawdown) return null

  const hasValidData = extractedTrades.length > 0
  const displayCurrentDayStartBalance = hasValidData ? currentDayStartBalance : initialCapital
  const displayDailyLossEquityLimit = hasValidData
    ? dailyLossEquityLimit
    : initialCapital - (dailyDrawdown / 100) * initialCapital

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Max Daily Loss</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            The maximum daily loss allowed before breaching account rule.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className="flex cursor-pointer items-end gap-2 transition-opacity hover:opacity-80"
          onClick={() => setShowAmounts(!showAmounts)}
        >
          <span className="text-xl font-semibold">
            {showAmounts ? formatCurrency(dailyDrawdownAmount) : `${dailyDrawdownUsed.toFixed(2)}%`}
          </span>
          <span className="text-muted-foreground text-xl">
            / {showAmounts ? formatCurrency(dailyDrawdownTargetAmount) : `${dailyDrawdown}%`}
          </span>
        </div>
        <div
          className="text-muted-foreground mb-2 cursor-pointer text-xs transition-opacity hover:opacity-80"
          onClick={() => setShowEquityLimit(!showEquityLimit)}
        >
          {showEquityLimit
            ? `Equity limit: ${formatCurrency(displayDailyLossEquityLimit)}`
            : `Start of day: ${formatCurrency(displayCurrentDayStartBalance)}`}
        </div>
        <ProgressBar
          progress={Math.max(0, Math.min(1, dailyDrawdownProgress / 100))}
          height={12}
          filledColor="bg-destructive"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default DailyDrawdownCard
