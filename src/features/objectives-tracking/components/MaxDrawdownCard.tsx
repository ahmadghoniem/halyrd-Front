import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateMaxDrawdownMetrics, cn, formatCurrency } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect, useState } from "react"

interface MaxDrawdownCardProps {
  className?: string
}

const MaxDrawdownCard: React.FC<MaxDrawdownCardProps> = ({ className }) => {
  const [showAmounts, setShowAmounts] = useState<boolean>(false)
  const config = useAppStore((state) => state.config) || {}
  const sessionData = useAppStore((state) => state.sessionData) || {
    capital: 0,
    balance: 0
  }
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const updateObjective = useAppStore((state) => state.updateObjective)
  const updateBreakingRule = useAppStore((state) => state.updateBreakingRule)

  const maxDrawdown = config.maxDrawdown ?? 5
  const maxDrawdownType = config.maxDrawdownType || "static"
  const initialCapital = sessionData.capital || 0

  const {
    maxDrawdownUsed = 0,
    maxDrawdownProgress = 0,
    maxDrawdownAmount = 0,
    maxDrawdownTargetAmount = 0,
    trailingLossEquityLimit = 0
  } = initialCapital && maxDrawdown
    ? calculateMaxDrawdownMetrics(
        extractedTrades,
        initialCapital,
        sessionData.balance,
        maxDrawdown,
        maxDrawdownType
      )
    : {}

  useEffect(() => {
    if (maxDrawdown > 0 && extractedTrades.length > 0 && initialCapital > 0) {
      updateObjective("maxDrawdown", maxDrawdownUsed < maxDrawdown)
      updateBreakingRule("maxDrawdownBroken", maxDrawdownUsed >= maxDrawdown)
    }
  }, [
    maxDrawdownUsed,
    maxDrawdown,
    extractedTrades.length,
    initialCapital,
    updateObjective,
    updateBreakingRule
  ])

  if (!maxDrawdown) return null

  const hasValidData = extractedTrades.length > 0
  const displayTrailingLossEquityLimit = hasValidData
    ? trailingLossEquityLimit
    : initialCapital - (maxDrawdown / 100) * initialCapital

  const getDrawdownTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      static: "Static",
      trailing: "Trailing (Fixed)",
      trailing_scaling: "Trailing (Scaling)"
    }
    return labels[type] || "Static"
  }

  const getDrawdownTypeDescription = (type: string): string => {
    const descriptions: Record<string, string> = {
      static:
        "The maximum static loss allowed before breaching account rule. Fixed limit based on starting capital.",
      trailing:
        "The maximum trailing loss allowed before breaching account rule. Trails up as equity increases with a fixed buffer based on initial capital.",
      trailing_scaling:
        "The maximum trailing loss allowed before breaching account rule. Trails up as equity increases with a scaling buffer that grows with performance."
    }
    return descriptions[type] || descriptions.static
  }

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">
          Max {getDrawdownTypeLabel(maxDrawdownType)} Loss
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            {getDrawdownTypeDescription(maxDrawdownType)}
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className="flex cursor-pointer items-end gap-2 transition-opacity hover:opacity-80"
          onClick={() => setShowAmounts(!showAmounts)}
        >
          <span className="text-xl font-semibold">
            {showAmounts ? formatCurrency(maxDrawdownAmount) : `${maxDrawdownUsed.toFixed(2)}%`}
          </span>
          <span className="text-muted-foreground text-xl">
            / {showAmounts ? formatCurrency(maxDrawdownTargetAmount) : `${maxDrawdown}%`}
          </span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">
          Equity limit: {formatCurrency(displayTrailingLossEquityLimit)}
        </div>
        <ProgressBar
          progress={Math.max(0, Math.min(1, maxDrawdownProgress / 100))}
          height={12}
          filledColor="bg-destructive"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default MaxDrawdownCard
