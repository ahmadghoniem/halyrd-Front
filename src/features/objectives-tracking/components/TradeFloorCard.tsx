import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { cn } from "@/utils"
import { Info } from "lucide-react"
import React from "react"

interface TradeFloorCardProps {
  className?: string
}

const TradeFloorCard: React.FC<TradeFloorCardProps> = ({ className }) => {
  const closedTrades = useAppStore((state) => state.closedTrades) ?? 0
  const tradeFloor = useAppStore((state) => state.tradeFloor) ?? 0

  const floorMet = tradeFloor > 0 && closedTrades >= tradeFloor

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Trade Floor</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Closed trades required before eligibility can be evaluated.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end gap-2">
          <span className="text-xl font-semibold">{closedTrades}</span>
          <span className="text-muted-foreground text-xl">/ {tradeFloor}</span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">
          {floorMet ? "Closed trades toward the floor" : "Evaluating — not enough trades yet"}
        </div>
        <ProgressBar
          progress={tradeFloor > 0 ? Math.max(0, Math.min(1, closedTrades / tradeFloor)) : 0}
          height={12}
          filledColor="bg-primary"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default TradeFloorCard
