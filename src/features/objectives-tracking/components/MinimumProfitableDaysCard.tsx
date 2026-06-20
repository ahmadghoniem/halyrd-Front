import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateProfitableDaysMetrics, cn } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect } from "react"

interface MinimumProfitableDaysCardProps {
  className?: string
}

const MinimumProfitableDaysCard: React.FC<MinimumProfitableDaysCardProps> = ({ className }) => {
  const config = useAppStore((state) => state.config) || {}
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const sessionData = useAppStore((state) => state.sessionData) || { capital: 0 }
  const updateObjective = useAppStore((state) => state.updateObjective)

  const minProfitableDays = config.requireProfitableDays || 0
  const { profitableDays } = calculateProfitableDaysMetrics(
    extractedTrades,
    sessionData.capital || 0
  )

  useEffect(() => {
    if (minProfitableDays > 0 && extractedTrades.length > 0) {
      updateObjective("minimumProfitableDays", profitableDays >= minProfitableDays)
    }
  }, [profitableDays, minProfitableDays, extractedTrades.length, updateObjective])

  if (minProfitableDays <= 0) return null

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">
          Minimum Profitable Days
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Minimum profitable days required. A profitable day is &gt;0.5% gain.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end gap-2">
          <span className="text-xl font-semibold">
            {typeof profitableDays === "number" && !isNaN(profitableDays) ? profitableDays : "--"}
          </span>
          <span className="text-muted-foreground text-xl">
            /{" "}
            {typeof minProfitableDays === "number" && !isNaN(minProfitableDays)
              ? minProfitableDays
              : "--"}
          </span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">Profitable days completed</div>
        <ProgressBar
          progress={
            typeof profitableDays === "number" && !isNaN(profitableDays) && minProfitableDays > 0
              ? Math.max(0, Math.min(1, profitableDays / minProfitableDays))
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

export default MinimumProfitableDaysCard
