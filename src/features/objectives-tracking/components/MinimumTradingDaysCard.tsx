import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateDailyDrawdownMetrics, cn } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect } from "react"

interface MinimumTradingDaysCardProps {
  className?: string
}

const MinimumTradingDaysCard: React.FC<MinimumTradingDaysCardProps> = ({ className }) => {
  const config = useAppStore((state) => state.config) || {}
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const sessionData = useAppStore((state) => state.sessionData) || { capital: 0 }
  const updateObjective = useAppStore((state) => state.updateObjective)

  const minTradingDays = config.minTradingDays || 0
  const { dailyPnLMap } = calculateDailyDrawdownMetrics(
    extractedTrades,
    sessionData.capital || 0,
    config.dailyDrawdown || 2
  )
  const tradingDays = Object.keys(dailyPnLMap).length

  useEffect(() => {
    if (minTradingDays > 0 && extractedTrades.length > 0) {
      updateObjective("minimumTradingDays", tradingDays >= minTradingDays)
    }
  }, [tradingDays, minTradingDays, extractedTrades.length, updateObjective])

  if (minTradingDays <= 0) return null

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Minimum Trading Days</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            The minimum number of trading days required to complete challenge.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end gap-2">
          <span className="text-xl font-semibold">
            {typeof tradingDays === "number" && !isNaN(tradingDays) ? tradingDays : "--"}
          </span>
          <span className="text-muted-foreground text-xl">
            / {typeof minTradingDays === "number" && !isNaN(minTradingDays) ? minTradingDays : "--"}
          </span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">Trading days completed</div>
        <ProgressBar
          progress={
            typeof tradingDays === "number" && !isNaN(tradingDays) && minTradingDays > 0
              ? Math.max(0, Math.min(1, tradingDays / minTradingDays))
              : 0
          }
          height={12}
          filledColor="bg-primary"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default MinimumTradingDaysCard
