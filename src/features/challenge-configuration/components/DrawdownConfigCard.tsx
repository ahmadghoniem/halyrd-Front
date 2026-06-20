import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import useAppStore from "@/store/useAppStore"
import type { ChallengeConfiguration } from "@/types"
import React from "react"
import DrawdownTypeSelector from "./DrawdownTypeSelector"
import NumberInput from "./NumberInput"

const DrawdownConfigCard: React.FC = () => {
  const config = useAppStore((state) => state.config)
  const updateChallengeConfig = useAppStore((state) => state.updateChallengeConfig)

  const updateConfigField = (field: keyof ChallengeConfiguration, value: any) =>
    updateChallengeConfig({ [field]: value })

  return (
    <Card>
      <CardContent className="flex flex-col gap-2.5 py-0">
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">Daily Drawdown</Label>
          <NumberInput
            value={config.dailyDrawdown || 0}
            onChange={(val) => updateConfigField("dailyDrawdown", val)}
            min={1}
            max={50}
            step={1}
            suffix="%"
          />
        </div>
        <Separator />
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">Max Drawdown</Label>
          <NumberInput
            value={config.maxDrawdown || 0}
            onChange={(val) => updateConfigField("maxDrawdown", val)}
            min={1}
            max={50}
            step={1}
            suffix="%"
          />
        </div>
        <Separator />
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">Max Drawdown Type</Label>
          <DrawdownTypeSelector
            value={config.maxDrawdownType || "static"}
            onChange={(type) => updateConfigField("maxDrawdownType", type)}
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default DrawdownConfigCard
