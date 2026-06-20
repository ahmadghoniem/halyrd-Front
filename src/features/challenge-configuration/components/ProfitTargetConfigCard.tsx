import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import useAppStore from "@/store/useAppStore"
import React from "react"
import NumberInput from "./NumberInput"

const ProfitTargetConfigCard: React.FC = () => {
  const config = useAppStore((state) => state.config)
  const updateChallengeConfig = useAppStore((state) => state.updateChallengeConfig)

  return (
    <Card>
      <CardContent className="flex flex-col gap-2 py-0">
        <div className="space-y-2">
          <Label className="text-muted-foreground mb-2 text-sm font-medium">Profit Target</Label>
          <NumberInput
            value={config.profitTarget || 0}
            onChange={(val) => updateChallengeConfig({ profitTarget: val })}
            min={1}
            max={50}
            step={1}
            suffix="%"
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfitTargetConfigCard
