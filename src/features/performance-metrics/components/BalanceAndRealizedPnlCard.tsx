import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Session } from "@/types"
import { cn, formatCurrency } from "@/utils"
import React from "react"

interface BalanceAndRealizedPnlCardProps {
  displayData: Session
  className?: string
}

const BalanceAndRealizedPnlCard: React.FC<BalanceAndRealizedPnlCardProps> = ({
  displayData,
  className
}) => {
  const balance = displayData?.balance ?? 0
  const realizedPnL = displayData?.realizedPnL ?? 0
  const pnlBase = balance - realizedPnL
  const pnlPercent = pnlBase !== 0 ? (realizedPnL / pnlBase) * 100 : 0

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardContent className="flex flex-row items-center justify-between px-2">
        <div className="flex flex-1 flex-col items-start">
          <span className="text-card-foreground mb-1 text-xs">Balance</span>
          <span className="text-2xl font-normal">{formatCurrency(balance)}</span>
        </div>
        <Separator className="mx-6 h-12" orientation="vertical" />
        <div className="flex flex-1 flex-col items-end">
          <span className="text-card-foreground mb-1 text-xs">Realized PnL</span>
          <span className="flex items-center gap-2 text-2xl font-normal">
            <span
              className={realizedPnL > 0 ? "text-success" : realizedPnL < 0 ? "text-danger" : ""}
            >
              {realizedPnL > 0 ? "+" : realizedPnL < 0 ? "-" : ""}
              {formatCurrency(Math.abs(realizedPnL))}
            </span>
            <span className="text-muted-foreground text-base">({pnlPercent.toFixed(2)}%)</span>
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export default BalanceAndRealizedPnlCard
