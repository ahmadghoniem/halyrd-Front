import { Separator } from "@/components/ui/separator"
import { formatCurrency, getPnLColor } from "@/utils"
import { Calendar } from "lucide-react"
import React from "react"
import { calculateDailyMetrics } from "../hooks/useDailyRecap"

interface DailyRecapItemProps {
  day: {
    date: Date
    dateKey: string
    trades: Trade[]
    totalPnL: number
    percentageChange?: number
  }
}

const DailyRecapItem: React.FC<DailyRecapItemProps> = ({ day }) => {
  const { winRate, avgRR, returnPercent } = calculateDailyMetrics(day)

  return (
    <div className="group bg-muted/30 border-border relative rounded-lg border p-2 transition-all duration-200">
      <div className="mb-1 flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <Calendar className="text-muted-foreground/60 h-4 w-4" />
            <span className="text-foreground/90 text-sm font-medium">
              {day.date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric"
              })}
            </span>
          </div>
          <div className={`text-lg font-semibold ${getPnLColor(day.totalPnL)}`}>
            {formatCurrency(day.totalPnL)}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-muted-foreground/70 text-xs">Return</span>
          <div
            className={`text-base font-bold ${
              day.percentageChange !== undefined && day.percentageChange > 0.5
                ? "text-profitable"
                : getPnLColor(day.totalPnL)
            }`}
          >
            {day.percentageChange > 0 ? "+" : ""}
            {returnPercent}%
          </div>
        </div>
      </div>
      <Separator orientation="horizontal" className="mb-2" />
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="text-foreground text-sm font-medium">{day.trades.length}</span>
            <span className="text-muted-foreground/80">
              {day.trades.length === 1 ? "trade" : "trades"}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-foreground text-sm font-medium">{winRate}%</span>
            <span className="text-muted-foreground/80">W/R</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-foreground text-sm font-medium">{avgRR}</span>
          <span className="text-muted-foreground/80">R/R</span>
        </div>
      </div>
    </div>
  )
}

export default DailyRecapItem
