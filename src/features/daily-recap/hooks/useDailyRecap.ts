import type { Session, Trade } from "@/types"
import { groupTradesByDay } from "@/utils"
import { useCallback, useEffect, useState } from "react"

interface DailyData {
  date: Date
  dateKey: string
  trades: Trade[]
  totalPnL: number
  percentageChange?: number
}

interface DailyMetrics {
  wins: number
  winRate: string
  avgRR: string
  returnPercent: string
}

export function useDailyRecap(extractedTrades: Trade[], sessionData: Session): DailyData[] {
  const [dailyData, setDailyData] = useState<DailyData[]>([])

  const calculateDailyAnalysis = useCallback(
    (trades: Trade[]) => {
      const dailyGroups = groupTradesByDay(trades)
      const startingCapital = parseFloat(
        typeof sessionData?.capital === "string"
          ? sessionData.capital.replace(/[$,]/g, "")
          : sessionData?.capital?.toString() || "0"
      )

      // Sort oldest to newest for balance calculation
      const dailyArray = Object.values(dailyGroups).sort(
        (a, b) => a.date.getTime() - b.date.getTime()
      )

      let runningBalance = startingCapital

      dailyArray.forEach((day) => {
        // Calculate percentage based on Start of Day Balance
        // If it's first day, runningBalance is initial capital.
        // If it's subsequent days, runningBalance includes previous days' PnL.
        day.percentageChange = runningBalance > 0 ? (day.totalPnL / runningBalance) * 100 : 0

        // Update running balance for NEXT day
        runningBalance += day.totalPnL
      })

      // Sort newest to oldest for display
      setDailyData(dailyArray.reverse())
    },
    [sessionData]
  )

  useEffect(() => {
    if (extractedTrades && extractedTrades.length > 0) {
      calculateDailyAnalysis(extractedTrades)
    } else {
      setDailyData([])
    }
  }, [extractedTrades, calculateDailyAnalysis])

  return dailyData
}

export const calculateDailyMetrics = (day: DailyData): DailyMetrics => {
  const wins = day.trades.filter((t) => {
    const realized = parseFloat(t.realized?.replace(/[$,]/g, "") || "0")
    return realized > 0
  }).length

  const winRate = day.trades.length > 0 ? ((wins / day.trades.length) * 100).toFixed(0) : "0"

  const validRRs = day.trades.map((t) => parseFloat(t.maxRR)).filter((rr) => !isNaN(rr))

  const avgRR =
    validRRs.length > 0
      ? (validRRs.reduce((a, b) => a + b, 0) / validRRs.length).toFixed(2)
      : "0.00"

  const returnPercent =
    day.percentageChange !== undefined ? day.percentageChange.toFixed(2) : "0.00"

  return {
    wins,
    winRate,
    avgRR,
    returnPercent
  }
}
