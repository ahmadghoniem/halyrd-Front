import type { Trade } from "@/types"
import { getLocalDateKey, parseTradeDate } from "@/utils"
import { useMemo } from "react"

interface ChartPoint {
  date: string
  dateTime: Date
  cumulativePnL: number
  tradePnL: number
  tradeNumber: number
  phase: "paper" | "live"
}

interface ChartDataResult {
  chartData: ChartPoint[]
  hasActualData: boolean
  /** Index of the last paper point / point at the paper->live transition, or null if paper-only. */
  transitionIndex: number | null
}

export function useChartData(tradesData: Trade[], initialCapital: number): ChartDataResult {
  return useMemo(() => {
    function processTradeData(trades: Trade[]): ChartPoint[] {
      if (!trades || trades.length === 0) return []
      const parsedTrades = trades
        .map((trade) => {
          const dateStr = trade.dateEnd || trade.dateStart || ""
          const dateObj = parseTradeDate(dateStr)
          const dayKey = getLocalDateKey(dateObj)
          let realized = 0
          if (typeof trade.realized === "string") {
            const realizedStr = trade.realized.replace("$", "").replace(/,/g, "")
            realized = Number.parseFloat(realizedStr)
          } else if (typeof trade.realized === "number") {
            realized = trade.realized
          }
          return {
            date: dayKey,
            dateTime: dateObj,
            cumulativePnL: 0,
            tradePnL: realized,
            tradeNumber: 0,
            // No live phase data source exists yet (Change #2b) — every
            // point defaults to "paper" until a real promotion timestamp
            // exists in the snapshot data.
            phase: "paper" as const
          }
        })
        .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())

      const initialPoint = {
        date: parsedTrades[0].date,
        dateTime: parsedTrades[0].dateTime,
        cumulativePnL: initialCapital,
        tradePnL: 0,
        tradeNumber: 0,
        phase: "paper" as const
      }

      let cumulativePnL = initialCapital
      const chartPoints = parsedTrades.map((trade, index) => {
        cumulativePnL += trade.tradePnL
        return {
          ...trade,
          cumulativePnL: Math.round(cumulativePnL * 100) / 100,
          tradeNumber: index + 1
        }
      })
      return [initialPoint, ...chartPoints]
    }

    function generatePlaceholderData(): ChartPoint[] {
      const baseValue = initialCapital || 10000
      const today = new Date()
      const fixedTradePnLs = [45.5, -28.75, 67.25, 92.0, -15.3, 78.5, 134.25]
      const placeholderData: ChartPoint[] = []
      let cumulativePnL = baseValue

      for (let i = 0; i < 7; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - (6 - i))
        const dateKey = getLocalDateKey(date)
        const tradePnL = fixedTradePnLs[i]
        cumulativePnL += tradePnL
        placeholderData.push({
          date: dateKey,
          dateTime: date,
          cumulativePnL: Math.round(cumulativePnL * 100) / 100,
          tradePnL: Math.round(tradePnL * 100) / 100,
          tradeNumber: i + 1,
          phase: "paper" as const
        })
      }
      return placeholderData
    }

    const hasActualData = tradesData && tradesData.length > 0
    const chartData = hasActualData ? processTradeData(tradesData) : generatePlaceholderData()

    // Index of the last "paper" point that immediately precedes a "live"
    // point — i.e. the paper->live transition. Null when the series is
    // entirely paper (no promotion has occurred yet).
    const firstLiveIndex = chartData.findIndex((point) => point.phase === "live")
    const transitionIndex = firstLiveIndex > 0 ? firstLiveIndex - 1 : null

    return {
      chartData,
      hasActualData,
      transitionIndex
    }
  }, [tradesData, initialCapital])
}
