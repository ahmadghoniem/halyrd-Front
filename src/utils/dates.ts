import type { Trade } from "@/types"

/**
 * Parses the date format used in sample trades (e.g., "6/06/25, 2:03 AM")
 * and returns a valid Date object
 */
export function parseTradeDate(dateString: string): Date {
  if (!dateString) return new Date()

  // Handle the format "6/06/25, 2:03 AM"
  const match = dateString.match(/(\d+)\/(\d+)\/(\d+),\s*(\d+):(\d+)\s*(AM|PM)/)
  if (match) {
    const [, month, day, year, hour, minute, ampm] = match
    const fullYear = parseInt(year) + 2000 // Convert 25 to 2025
    const monthIndex = parseInt(month) - 1 // Month is 0-indexed
    const dayNum = parseInt(day)
    let hourNum = parseInt(hour)

    // Convert to 24-hour format
    if (ampm === "PM" && hourNum !== 12) {
      hourNum += 12
    } else if (ampm === "AM" && hourNum === 12) {
      hourNum = 0
    }

    return new Date(fullYear, monthIndex, dayNum, hourNum, parseInt(minute))
  }

  // Fallback to regular Date parsing
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    console.warn(`Invalid date format: ${dateString}, using current date`)
    return new Date()
  }
  return date
}

/**
 * Gets a date key (YYYY-MM-DD) using local time components.
 */
export function getLocalDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/**
 * Formats a date string with consistent formatting
 */
export const formatDate = (dateStr: string): string => {
  if (!dateStr) return ""
  try {
    const date = parseTradeDate(dateStr)
    return date.toLocaleString("en-GB", {
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })
  } catch {
    return dateStr
  }
}

/**
 * Calculates trade duration from trade start and end dates
 */
export const calculateHeldTime = (trade: Trade): string | null => {
  if (!trade.dateStart || !trade.dateEnd) return null

  try {
    const startDate = parseTradeDate(trade.dateStart)
    const endDate = parseTradeDate(trade.dateEnd)

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return null

    const timeDiff = endDate.getTime() - startDate.getTime()
    const minutes = Math.floor(timeDiff / (1000 * 60))
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) {
      return `${days}d ${hours % 24}h ${minutes % 60}m`
    } else if (hours > 0) {
      return `${hours}h ${minutes % 60}m`
    } else {
      return `${minutes}m`
    }
  } catch {
    return null
  }
}
