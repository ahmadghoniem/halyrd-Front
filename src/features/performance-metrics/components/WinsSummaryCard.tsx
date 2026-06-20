import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { PerformanceStats } from "@/types"
import { cn, formatCurrency } from "@/utils"
import React from "react"

interface WinsSummaryCardProps {
  stats: PerformanceStats
  className?: string
}

const WinsSummaryCard: React.FC<WinsSummaryCardProps> = ({ stats, className }) => {
  return (
    <Card className={cn("bg-card py-2", className)}>
      <CardContent className="flex flex-row items-center justify-between px-2">
        <div className="flex flex-1 flex-col items-start">
          <span className="text-card-foreground mb-1 text-xs">Average Win</span>
          <div className="flex items-center gap-2">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path
                d="M3 17L9 11L13 15L21 7"
                stroke="var(--success)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="21" cy="7" r="1.5" fill="var(--success)" />
            </svg>
            <span className="text-success text-2xl font-normal">
              {formatCurrency(stats.averageProfit)}
            </span>
          </div>
        </div>
        <Separator className="mx-6 h-12" orientation="vertical" />
        <div className="flex flex-1 flex-col items-end">
          <span className="text-card-foreground mb-1 text-xs">Max Consecutive Wins</span>
          <span className="text-success text-2xl font-normal">{stats.maxConsecutiveWins}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default WinsSummaryCard
