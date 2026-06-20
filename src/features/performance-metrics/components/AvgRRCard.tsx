import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Trade } from "@/types"
import { cn } from "@/utils"
import { Info } from "lucide-react"
import React from "react"

interface AvgRRCardProps {
  extractedTrades: Trade[]
  className?: string
}

const AvgRRCard: React.FC<AvgRRCardProps> = ({ extractedTrades, className }) => {
  let avgRR = 0
  if (extractedTrades && extractedTrades.length > 0) {
    const validRRs = extractedTrades
      .map((t) => parseFloat(String(t.maxRR)))
      .filter((rr) => !isNaN(rr))
    if (validRRs.length > 0) {
      avgRR = validRRs.reduce((a, b) => a + b, 0) / validRRs.length
    }
  }
  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2">
        <span>Avg R/R</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} aria-label="Info about Avg R/R" />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Average Reward-to-Risk ratio. Shows the average potential reward compared to risk taken
            per trade.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent>
        <div className="text-xl font-normal">{avgRR.toFixed(2)}</div>
      </CardContent>
    </Card>
  )
}

export default AvgRRCard
