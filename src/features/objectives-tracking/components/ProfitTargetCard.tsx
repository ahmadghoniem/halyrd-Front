import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { calculateTargetProgress, cn, formatCurrency, getTargetAmount } from "@/utils"
import { Info } from "lucide-react"
import React, { useEffect, useMemo, useState } from "react"

interface ProfitTargetCardProps {
  className?: string
}

const ProfitTargetCard: React.FC<ProfitTargetCardProps> = ({ className }) => {
  const [showAmounts, setShowAmounts] = useState<boolean>(false)
  const config = useAppStore((state) => state.config) || {}
  const sessionData = useAppStore((state) => state.sessionData) || { capital: 0, realizedPnL: 0 }
  const updateObjective = useAppStore((state) => state.updateObjective)

  const profitTarget = config.profitTarget || 0

  const profitTargetData = useMemo(() => {
    if (!profitTarget) {
      return {
        progress: 0,
        targetPercentage: 0,
        targetAmount: 0,
        actualProfitAchieved: 0,
        actualProfitAmount: 0,
        isMet: false
      }
    }

    const targetPercentage =
      typeof profitTarget === "object" ? profitTarget.phase1 || 0 : Number(profitTarget) || 0
    const targetAmount = getTargetAmount(targetPercentage, sessionData.capital || 0)
    const progress = calculateTargetProgress(
      targetPercentage,
      sessionData.capital || 0,
      sessionData.realizedPnL || 0
    )
    const totalProfitPercentage =
      sessionData.capital > 0 ? (sessionData.realizedPnL / sessionData.capital) * 100 : 0
    const actualProfitAchieved = Math.max(0, Math.min(totalProfitPercentage, targetPercentage))
    const actualProfitAmount = Math.max(0, (actualProfitAchieved / 100) * sessionData.capital)
    const isMet = actualProfitAchieved >= targetPercentage

    return {
      progress,
      targetPercentage,
      targetAmount,
      actualProfitAchieved,
      actualProfitAmount,
      isMet
    }
  }, [profitTarget, sessionData.capital, sessionData.realizedPnL])

  useEffect(() => {
    if (profitTargetData.targetPercentage > 0 && sessionData.capital > 0) {
      updateObjective("profitTarget", profitTargetData.isMet)
    }
  }, [
    profitTargetData.isMet,
    profitTargetData.targetPercentage,
    sessionData.capital,
    updateObjective
  ])

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Profit Target</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>The profit target for the challenge.</TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className="flex cursor-pointer items-end gap-2 transition-opacity hover:opacity-80"
          onClick={() => setShowAmounts(!showAmounts)}
        >
          <span className="text-xl font-semibold">
            {showAmounts
              ? formatCurrency(profitTargetData.actualProfitAmount)
              : `${profitTargetData.actualProfitAchieved.toFixed(1)}%`}
          </span>
          <span className="text-muted-foreground text-xl">
            /{" "}
            {showAmounts
              ? formatCurrency(profitTargetData.targetAmount)
              : `${profitTargetData.targetPercentage.toFixed(1)}%`}
          </span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">
          {!profitTargetData.targetPercentage
            ? "Set profit target"
            : profitTargetData.isMet
              ? "Target achieved!"
              : `${formatCurrency(profitTargetData.targetAmount - profitTargetData.actualProfitAmount)} to target`}
        </div>
        <ProgressBar
          progress={Math.max(
            0,
            Math.min(
              1,
              profitTargetData.targetPercentage > 0
                ? profitTargetData.actualProfitAchieved / profitTargetData.targetPercentage
                : 0
            )
          )}
          height={12}
          filledColor="bg-primary"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default ProfitTargetCard
