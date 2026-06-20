import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressBar } from "@/components/ui/progressbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import useAppStore from "@/store/useAppStore"
import { cn } from "@/utils"
import { Info } from "lucide-react"
import React from "react"

interface EvaluationWindowCardProps {
  className?: string
}

const EvaluationWindowCard: React.FC<EvaluationWindowCardProps> = ({ className }) => {
  const windowDayElapsed = useAppStore((state) => state.windowDayElapsed) ?? 0
  const windowDays = useAppStore((state) => state.windowDays) ?? 0

  return (
    <Card className={cn("gap-2 py-2 text-xs font-medium", className)}>
      <CardHeader className="flex items-center justify-between px-2 pb-0">
        <span className="text-xs font-semibold tracking-wide capitalize">Evaluation Window</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-pointer align-middle">
              <Info size={14} />
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>
            Extends past day {windowDays} if the trade floor is unmet by then.
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end gap-2">
          <span className="text-xl font-semibold">Day {windowDayElapsed}</span>
          <span className="text-muted-foreground text-xl">/ {windowDays}</span>
        </div>
        <div className="text-muted-foreground mb-2 text-xs">
          Window extends if the trade floor isn&apos;t met by day {windowDays}
        </div>
        <ProgressBar
          progress={windowDays > 0 ? Math.max(0, Math.min(1, windowDayElapsed / windowDays)) : 0}
          height={12}
          filledColor="bg-primary"
          emptyColor="bg-accent"
        />
      </CardContent>
    </Card>
  )
}

export default EvaluationWindowCard
