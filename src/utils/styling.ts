import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { parsePnL } from "./currency"

/**
 * Combines tailwind classes safely
 */
export function cn(...inputs: any[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Gets PnL color based on realized amount
 */
export const getPnLColor = (realized: string | number): string => {
  const amount = parsePnL(realized)
  if (amount === 0) return "text-muted-foreground"
  return amount > 0 ? "text-success" : "text-danger"
}

/**
 * Gets side badge variant
 */
export const getSideBadge = (side: string): string => {
  if (!side) return "secondary"
  return side.toLowerCase() === "buy" ? "buy" : "sell"
}
