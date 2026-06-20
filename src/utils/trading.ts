import type { Trade } from "@/types"
import { formatCurrency, parsePnL } from "./currency"
import { calculateHeldTime, formatDate, getLocalDateKey, parseTradeDate } from "./dates"
import { cleanNumber } from "./math"
import { getPnLColor, getSideBadge } from "./styling"

// Constants
const CONSTANTS = {
  BREAKEVEN_THRESHOLD: 0.1,
  REQUIRED_PROFITABLE_DAYS: 3,
  MIN_DAY_PROFIT_RATIO: 0.005,
  DEFAULT_CONSISTENCY_THRESHOLD: 15
}

interface DailyGroup {
  date: Date
  dateKey: string
  trades: Trade[]
  totalPnL: number
}

interface RiskResult {
  percent: string
  amount: number
  historicalBalance: number
}

interface MaxDrawdownMetrics {
  maxDrawdownProgress: number
  maxDrawdownUsed: number
  trailingLossEquityLimit: number
  maxDrawdownAmount: number
  maxDrawdownTargetAmount: number
}

interface DailyDrawdownMetrics {
  dailyDrawdownUsed: number
  dailyDrawdownProgress: number
  dailyDrawdownAmount: number
  dailyDrawdownTargetAmount: number
  currentDayStartBalance: number
  dailyLossEquityLimit: number
  dailyPnLMap: Record<string, number>
}

interface ProfitableDaysMetrics {
  profitableDays: number
  profitableDaysProgress: number
  tradingDays: number
}

interface ConsistencyRuleResult {
  isConsistent: boolean
  highestDailyPercentage: number
  totalProfits: number
  dailyProfits: Record<string, number>
  dailyPnLMap: Record<string, number>
  violationDay: string | null
  violationPercentage: number
  threshold: number
  tradingDays: number
  message: string
}

interface ProcessedTrade extends Trade {
  startDate: Date
  endDate: Date
  riskPercentage: RiskResult
  heldTime: string | null
  formattedDates: {
    start: string
    end: string
  }
  formattedRealized: string
  pnlColor: string
  sideBadge: string
}

/**
 * Groups trades by day based on exit date (or start date if exit is missing).
 * Returns a map of dateKey -> { date, dateKey, trades: [], totalPnL: 0 }
 */
export const groupTradesByDay = (trades: Trade[]): Record<string, DailyGroup> => {
  const dailyGroups: Record<string, DailyGroup> = {}

  trades.forEach((trade) => {
    try {
      // Use exit date for PnL attribution, fallback to start date
      const date = parseTradeDate(trade.dateEnd || trade.dateStart)
      const dateKey = getLocalDateKey(date)
      const realized = parsePnL(trade.realized)

      if (!dailyGroups[dateKey]) {
        dailyGroups[dateKey] = {
          date: date,
          dateKey: dateKey,
          trades: [],
          totalPnL: 0
        }
      }

      dailyGroups[dateKey].trades.push(trade)
      dailyGroups[dateKey].totalPnL += realized
    } catch (error) {
      console.warn("Error grouping trade:", trade, error)
    }
  })

  return dailyGroups
}

/**
 * Helper function to create daily PnL map from trades
 */
const createDailyPnLMap = (trades: Trade[]): Record<string, number> => {
  const groups = groupTradesByDay(trades)
  const map: Record<string, number> = {}
  Object.values(groups).forEach((group) => {
    map[group.dateKey] = group.totalPnL
  })
  return map
}

/**
 * Gets target amount for profit target
 */
export const getTargetAmount = (profitTarget: number, capital: number): number => {
  return (capital * (profitTarget || 0)) / 100
}

/**
 * Calculates target progress
 */
export const calculateTargetProgress = (
  profitTarget: number,
  capital: number,
  realizedPnL: number
): number => {
  const targetAmount = ((profitTarget || 0) / 100) * capital

  if (targetAmount <= 0) return 0

  if (realizedPnL >= targetAmount) {
    return 100
  } else {
    return Math.max(0, (realizedPnL / targetAmount) * 100)
  }
}

/**
 * Calculates historical account balance for a specific trade
 */
export const calculateHistoricalBalance = (trade: Trade, currentBalance: number): number => {
  if (!trade.realized || !currentBalance) {
    return currentBalance
  }

  try {
    const realizedAmount = parsePnL(trade.realized)
    if (isNaN(realizedAmount)) return currentBalance

    const historicalBalance = currentBalance - realizedAmount
    return Math.max(historicalBalance, 0)
  } catch (error) {
    console.error("Error calculating historical balance:", error)
    return currentBalance
  }
}

/**
 * Calculate actual risk amount for a losing trade
 */
const calculateLossRiskAmount = (trade: Trade): number => {
  const realized = parsePnL(trade.realized)
  const entry = cleanNumber(trade.entry)
  const sl = cleanNumber(trade.initialSL)
  const close = cleanNumber(trade.closeAvg)

  // If closed exactly at SL, actual risk equals realized loss
  if (close === sl) return Math.abs(realized)

  const slMove = Math.abs(entry - sl)
  const closeMove = Math.abs(entry - close)

  // Calculate proportional risk if both moves are valid
  if (slMove > 0 && closeMove > 0) {
    return (Math.abs(realized) * slMove) / closeMove
  }

  return Math.abs(realized)
}

/**
 * Calculates risk percentage based on actual trade history (RR ratio)
 */
export const calculateRiskPercentage = (trade: Trade, accountBalance: number): RiskResult => {
  const realizedAmount = parsePnL(trade.realized)
  const maxRR = cleanNumber(trade.maxRR)

  if (realizedAmount === 0)
    return {
      percent: "0.00",
      amount: 0,
      historicalBalance: accountBalance
    }

  const historicalBalance = calculateHistoricalBalance(trade, accountBalance)

  if (realizedAmount > 0) {
    // For winning trades, calculate risk from RR ratio
    const actualRiskAmount = maxRR > 0 ? realizedAmount / maxRR : 0
    const riskPercentage = historicalBalance > 0 ? (actualRiskAmount / historicalBalance) * 100 : 0

    return {
      percent: riskPercentage.toFixed(2),
      amount: actualRiskAmount,
      historicalBalance: historicalBalance
    }
  }

  // For losing trades, calculate actual risk
  const riskAmount = calculateLossRiskAmount(trade)
  const riskPercentage = historicalBalance > 0 ? (riskAmount / historicalBalance) * 100 : 0

  return {
    percent: riskPercentage.toFixed(2),
    amount: riskAmount,
    historicalBalance: historicalBalance
  }
}

export const calculateMaxDrawdownMetrics = (
  extractedTrades: Trade[],
  initialCapital: number,
  accountBalance: number,
  maxDrawdown: number,
  maxDrawdownType = "static"
): MaxDrawdownMetrics => {
  if (!initialCapital || !maxDrawdown || !extractedTrades.length) {
    return {
      maxDrawdownProgress: 0,
      maxDrawdownUsed: 0,
      trailingLossEquityLimit: initialCapital,
      maxDrawdownAmount: 0,
      maxDrawdownTargetAmount: 0
    }
  }

  // Create a copy to avoid mutating original array
  const sortedTrades = [...extractedTrades].sort((a, b) => a.rowIndex - b.rowIndex)
  let runningPnL = 0
  let maxEquity = initialCapital

  sortedTrades.forEach((trade) => {
    const realized = parseFloat(trade.realized?.replace(/[$,]/g, "") || "0")
    runningPnL += realized
    const currentEquity = initialCapital + runningPnL
    if (currentEquity > maxEquity) maxEquity = currentEquity
  })

  const baseValue = maxDrawdownType === "trailing_scaling" ? maxEquity : initialCapital
  const currentDrawdownAmount = Math.max(0, maxEquity - accountBalance)
  const maxDrawdownUsed = baseValue > 0 ? (currentDrawdownAmount / baseValue) * 100 : 0
  const maxDrawdownAmount = (maxDrawdownUsed / 100) * baseValue
  const maxDrawdownTargetAmount = (maxDrawdown / 100) * baseValue

  const trailingLossEquityLimit = maxEquity - (maxDrawdown / 100) * baseValue
  const maxDrawdownProgress = Math.min(
    100,
    maxDrawdown > 0 ? (maxDrawdownUsed / maxDrawdown) * 100 : 0
  )

  return {
    maxDrawdownProgress,
    maxDrawdownUsed,
    trailingLossEquityLimit,
    maxDrawdownAmount,
    maxDrawdownTargetAmount
  }
}

export const calculateDailyDrawdownMetrics = (
  extractedTrades: Trade[],
  initialCapital: number,
  dailyDrawdown: number
): DailyDrawdownMetrics => {
  if (!initialCapital || !dailyDrawdown || !extractedTrades.length) {
    return {
      dailyDrawdownUsed: 0,
      dailyDrawdownProgress: 0,
      dailyDrawdownAmount: 0,
      dailyDrawdownTargetAmount: 0,
      currentDayStartBalance: initialCapital,
      dailyLossEquityLimit: initialCapital,
      dailyPnLMap: {}
    }
  }

  const dailyPnLMap = createDailyPnLMap(extractedTrades)

  const sortedDates = Object.keys(dailyPnLMap).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime()
  )

  if (sortedDates.length === 0) {
    return {
      dailyDrawdownUsed: 0,
      dailyDrawdownProgress: 0,
      dailyDrawdownAmount: 0,
      dailyDrawdownTargetAmount: 0,
      currentDayStartBalance: initialCapital,
      dailyLossEquityLimit: initialCapital,
      dailyPnLMap: {}
    }
  }

  const currentDate = sortedDates[sortedDates.length - 1]
  let currentDayStartBalance = initialCapital

  sortedDates.forEach((date) => {
    if (date < currentDate) {
      currentDayStartBalance += dailyPnLMap[date]
    }
  })

  const currentDayPnL = dailyPnLMap[currentDate] || 0
  const currentDayLoss = currentDayPnL < 0 ? Math.abs(currentDayPnL) : 0

  const dailyDrawdownTargetAmount = (dailyDrawdown / 100) * currentDayStartBalance
  const dailyDrawdownAmount = currentDayLoss
  const dailyDrawdownUsed =
    currentDayLoss > 0 && currentDayStartBalance > 0
      ? (currentDayLoss / currentDayStartBalance) * 100
      : 0
  const dailyDrawdownProgress = Math.min(
    100,
    Math.max(0, dailyDrawdown > 0 ? (dailyDrawdownUsed / dailyDrawdown) * 100 : 0)
  )

  const dailyLossEquityLimit = currentDayStartBalance - dailyDrawdownTargetAmount

  return {
    dailyDrawdownUsed,
    dailyDrawdownProgress,
    dailyDrawdownAmount,
    dailyDrawdownTargetAmount,
    currentDayStartBalance,
    dailyLossEquityLimit,
    dailyPnLMap
  }
}

export const calculateProfitableDaysMetrics = (
  extractedTrades: Trade[],
  initialCapital: number
): ProfitableDaysMetrics => {
  if (!initialCapital) {
    return {
      profitableDays: 0,
      profitableDaysProgress: 0,
      tradingDays: 0
    }
  }

  const dailyPnLMap = createDailyPnLMap(extractedTrades)

  let profitableDays = 0
  const minDayProfit = CONSTANTS.MIN_DAY_PROFIT_RATIO * initialCapital

  Object.values(dailyPnLMap).forEach((dayPnL) => {
    if (dayPnL >= minDayProfit) profitableDays++
  })

  const profitableDaysProgress = Math.min(
    100,
    (profitableDays / CONSTANTS.REQUIRED_PROFITABLE_DAYS) * 100
  )
  const tradingDays = Object.keys(dailyPnLMap).length

  return {
    profitableDays,
    profitableDaysProgress,
    tradingDays
  }
}

export const calculateConsistencyRule = (
  tradesData: Trade[],
  threshold = CONSTANTS.DEFAULT_CONSISTENCY_THRESHOLD
): ConsistencyRuleResult => {
  if (!tradesData || tradesData.length === 0) {
    return {
      isConsistent: true,
      highestDailyPercentage: 0,
      totalProfits: 0,
      dailyProfits: {},
      dailyPnLMap: {},
      violationDay: null,
      violationPercentage: 0,
      threshold,
      tradingDays: 0,
      message: "No trades available"
    }
  }

  const dailyPnLMap = createDailyPnLMap(tradesData)
  const dailyProfits: Record<string, number> = {}
  let totalProfits = 0

  Object.entries(dailyPnLMap).forEach(([dateKey, pnl]) => {
    if (pnl > 0) {
      dailyProfits[dateKey] = pnl
      totalProfits += pnl
    }
  })

  const tradingDays = Object.keys(dailyPnLMap).length

  let highestDailyPercentage = 0
  let violationDay: string | null = null
  let violationPercentage = 0

  Object.entries(dailyProfits).forEach(([date, dailyProfit]) => {
    const dailyPercentage = totalProfits > 0 ? (dailyProfit / totalProfits) * 100 : 0

    if (dailyPercentage > highestDailyPercentage) {
      highestDailyPercentage = dailyPercentage
    }

    if (dailyPercentage > threshold) {
      violationDay = date
      violationPercentage = dailyPercentage
    }
  })

  const isConsistent = highestDailyPercentage <= threshold

  let message = ""
  if (totalProfits === 0) {
    message = "No profits yet"
  } else if (isConsistent) {
    message = "Consistent trading!"
  } else {
    message = "Spread profits evenly"
  }

  return {
    isConsistent,
    highestDailyPercentage,
    totalProfits,
    dailyProfits,
    dailyPnLMap,
    violationDay,
    violationPercentage,
    threshold,
    tradingDays,
    message
  }
}

export const isBreakevenTrade = (trade: Trade): boolean => {
  if (trade.maxRR === "N/A") return true

  const rrNum = parseFloat(trade.maxRR)
  if (!isNaN(rrNum) && rrNum >= 0 && rrNum <= CONSTANTS.BREAKEVEN_THRESHOLD) return true

  if (trade.maxRR === "Loss") {
    const riskAmount = calculateLossRiskAmount(trade)
    const realized = parsePnL(trade.realized)

    if (riskAmount > 0) {
      const realizedRR = realized / riskAmount
      if (Math.abs(realizedRR) <= CONSTANTS.BREAKEVEN_THRESHOLD) return true
    }
  }

  return false
}

export const getRRDisplayValue = (trade: Trade): string => {
  const maxRR = trade?.maxRR

  if (maxRR === "N/A") return "B/E"

  const rrNum = parseFloat(maxRR)
  if (!isNaN(rrNum) && rrNum >= 0 && rrNum <= CONSTANTS.BREAKEVEN_THRESHOLD) return "B/E"

  if (maxRR === "Loss") {
    const riskAmount = calculateLossRiskAmount(trade)
    const realized = parsePnL(trade.realized)

    if (riskAmount > 0) {
      const realizedRR = realized / riskAmount
      if (Math.abs(realizedRR) <= CONSTANTS.BREAKEVEN_THRESHOLD) return "B/E"
    }

    return "-1"
  }

  return maxRR || ""
}

export const preprocessTradeData = (
  tradesData: Trade[],
  accountBalance: number
): ProcessedTrade[] => {
  return tradesData.map((trade) => {
    const startDate = parseTradeDate(trade.dateStart)
    const endDate = parseTradeDate(trade.dateEnd)

    const riskPercentage = calculateRiskPercentage(trade, accountBalance)
    const heldTime = calculateHeldTime(trade)
    const formattedDates = {
      start: formatDate(trade.dateStart),
      end: formatDate(trade.dateEnd)
    }

    return {
      ...trade,
      startDate,
      endDate,
      riskPercentage,
      heldTime,
      formattedDates,
      formattedRealized: formatCurrency(trade.realized),
      pnlColor: getPnLColor(trade.realized),
      sideBadge: getSideBadge(trade.side)
    }
  })
}
