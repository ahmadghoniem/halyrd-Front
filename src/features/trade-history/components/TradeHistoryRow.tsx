import { Badge } from "@/components/ui/badge"
import type { Trade } from "@/types"
import { formatCurrency, getRRDisplayValue } from "@/utils"
import React, { memo } from "react"

interface VisibleColumns {
  asset: boolean
  dateStart: boolean
  dateEnd: boolean
  rr: boolean
  risk: boolean
  realized: boolean
  duration: boolean
}

interface TradeHistoryRowProps {
  trade: Trade & {
    sideBadge?: "buy" | "sell"
    formattedDates?: {
      start: string
      end: string
    }
    riskPercentage?: {
      percent: number
      amount: number
    }
    formattedRealized?: string
    pnlColor?: string
    heldTime?: string
    duration?: string
  }
  visibleColumns: VisibleColumns
}

const TradeHistoryRow: React.FC<TradeHistoryRowProps> = memo(({ trade, visibleColumns }) => {
  return (
    <tr className="border-border hover:bg-muted/50 border-b transition-colors">
      {visibleColumns.asset && <td className="p-2.5 text-sm font-medium">{trade.asset}</td>}
      {visibleColumns.dateStart && (
        <td className="text-muted-foreground p-2.5 text-sm">{trade.formattedDates?.start}</td>
      )}
      {visibleColumns.dateEnd && (
        <td className="text-muted-foreground p-2.5 text-sm">{trade.formattedDates?.end}</td>
      )}
      {visibleColumns.rr && (
        <td className="text-foreground p-2.5 text-sm">
          <span>{getRRDisplayValue(trade)}</span>
        </td>
      )}
      {visibleColumns.risk && (
        <td className="p-2.5 text-sm">
          {trade.riskPercentage ? (
            <div>
              <span className="font-medium">{trade.riskPercentage.percent}%</span>
              <div className="text-muted-foreground text-xs">
                ({formatCurrency(trade.riskPercentage.amount)})
              </div>
            </div>
          ) : (
            "N/A"
          )}
        </td>
      )}
      {visibleColumns.realized && (
        <td className="p-2.5">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${trade.pnlColor}`}>
              {trade.formattedRealized}
            </span>
          </div>
        </td>
      )}
      {visibleColumns.duration && (
        <td className="p-2.5 text-sm">
          <div>
            <div className="text-foreground">{trade.heldTime || trade.duration || "-"}</div>
          </div>
        </td>
      )}
    </tr>
  )
})

TradeHistoryRow.displayName = "TradeHistoryRow"

export default TradeHistoryRow
