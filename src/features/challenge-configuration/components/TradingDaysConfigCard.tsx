import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import useAppStore from "@/store/useAppStore"
import React from "react"
import NumberInput from "./NumberInput"

const TradingDaysConfigCard: React.FC = () => {
  const config = useAppStore((state) => state.config)
  const updateChallengeConfig = useAppStore((state) => state.updateChallengeConfig)

  return (
    <Card>
      <CardContent className="flex flex-col gap-2.5 py-0">
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">Minimum Trading Days</Label>
          <NumberInput
            value={config.minTradingDays || 0}
            onChange={(val) => updateChallengeConfig({ minTradingDays: Math.max(0, val) })}
            min={0}
            max={30}
            step={1}
          />
        </div>
        <Separator />
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">
            Minimum Profitable Days
          </Label>
          <NumberInput
            value={config.requireProfitableDays || 0}
            onChange={(val) => updateChallengeConfig({ requireProfitableDays: Math.max(0, val) })}
            min={0}
            max={30}
            step={1}
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default TradingDaysConfigCard
