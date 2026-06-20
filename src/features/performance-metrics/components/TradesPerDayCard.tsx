import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { PerformanceStats } from "@/types"
import { cn } from "@/utils"
import { Info } from "lucide-react"
import React from "react"

interface TradesPerDayCardProps {
  stats: PerformanceStats
  className?: string
}

const TradesPerDayCard: React.FC<TradesPerDayCardProps> = ({ stats, className }) => {
  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2">
        <span>Trades/day</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} aria-label="Info about Trades/day" />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Closed trades divided by evaluation-window days elapsed. Displayed only — it
            never gates eligibility or promotion.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent>
        <div className="text-xl font-normal">
          {stats.tradesPerDay.toFixed(1)}
          <span className="text-muted-foreground ml-1 text-xs font-normal">trades / day</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default TradesPerDayCard
