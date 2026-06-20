import type { Trade } from "@/types"
import { getLocalDateKey, parseTradeDate } from "@/utils"
import { useMemo } from "react"

interface ChartPoint {
  date: string
  dateTime: Date
  cumulativePnL: number
  tradePnL: number
  tradeNumber: number
}

interface ChartDataResult {
  chartData: ChartPoint[]
  hasActualData: boolean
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
            tradeNumber: 0
          }
        })
        .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())

      const initialPoint = {
        date: parsedTrades[0].date,
        dateTime: parsedTrades[0].dateTime,
        cumulativePnL: initialCapital,
        tradePnL: 0,
        tradeNumber: 0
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
          tradeNumber: i + 1
        })
      }
      return placeholderData
    }

    const hasActualData = tradesData && tradesData.length > 0
    const chartData = hasActualData ? processTradeData(tradesData) : generatePlaceholderData()

    return {
      chartData,
      hasActualData
    }
  }, [tradesData, initialCapital])
}
