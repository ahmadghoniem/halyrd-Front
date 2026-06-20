import { cleanNumber } from "./math"

/**
 * Parses PnL values consistently
 */
export const parsePnL = (realized: string | number): number => {
  if (!realized) return 0
  return cleanNumber(realized)
}

/**
 * Formats currency with consistent formatting in K format (thousands)
 */
export const formatCurrency = (amount: string | number): string => {
  if (!amount) return "$0.00"

  const numAmount = cleanNumber(amount)
  if (isNaN(numAmount)) return amount.toString()

  const absAmount = Math.abs(numAmount)
  const sign = numAmount < 0 ? "-" : ""

  // Use "K" abbreviation starting from 10,000
  if (absAmount >= 10000) {
    const kValue = absAmount / 1000
    const formatted = kValue.toFixed(2)
    return `${sign}$${formatted}K`
  }

  // Below 10,000 → show normally with commas via toLocaleString
  const formatted = absAmount.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  })

  return `${sign}$${formatted}`
}

/**
 * Simple currency formatting with thousands separator (commas) but no K abbreviation
 */
export const simpleFormatCurrency = (amount: string | number): string => {
  if (!amount) return "$0"

  const numValue = Number(amount)
  if (isNaN(numValue)) return amount.toString()

  const sign = numValue < 0 ? "-" : ""
  const absValue = Math.abs(numValue)

  const formatted = absValue.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })

  return `${sign}$${formatted}`
}
