import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { PerformanceStats } from "@/types"
import { cn, formatCurrency } from "@/utils"
import React from "react"

interface LossesSummaryCardProps {
  stats: PerformanceStats
  className?: string
}

const LossesSummaryCard: React.FC<LossesSummaryCardProps> = ({ stats, className }) => {
  return (
    <Card className={cn("bg-card py-2", className)}>
      <CardContent className="flex flex-row items-center justify-between px-2">
        <div className="flex flex-1 flex-col items-start">
          <span className="text-card-foreground mb-1 text-xs">Average Loss</span>
          <div className="flex items-center gap-2">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path
                d="M3 7L9 13L13 9L21 17"
                stroke="var(--danger)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="21" cy="17" r="1.5" fill="var(--danger)" />
            </svg>
            <span className="text-danger text-2xl font-normal">
              {formatCurrency(stats.averageLoss)}
            </span>
          </div>
        </div>
        <Separator className="mx-6 h-12" orientation="vertical" />
        <div className="flex flex-1 flex-col items-end">
          <span className="text-card-foreground mb-1 text-xs">Max Consecutive Losses</span>
          <span className="text-danger text-2xl font-normal">{stats.maxConsecutiveLosses}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default LossesSummaryCard
