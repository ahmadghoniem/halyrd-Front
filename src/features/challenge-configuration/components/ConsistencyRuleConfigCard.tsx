import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import useAppStore from "@/store/useAppStore"
import React from "react"
import NumberInput from "./NumberInput"

const ConsistencyRuleConfigCard: React.FC = () => {
  const config = useAppStore((state) => state.config)
  const updateChallengeConfig = useAppStore((state) => state.updateChallengeConfig)

  return (
    <Card>
      <CardContent className="flex flex-col gap-2 py-0">
        <div className="space-y-2">
          <Label className="text-muted-foreground text-sm font-medium">Consistency Rule</Label>
          <NumberInput
            value={config.consistencyRule !== undefined ? config.consistencyRule : 15}
            onChange={(value) => updateChallengeConfig({ consistencyRule: value })}
            min={0}
            max={60}
            step={5}
            suffix="%"
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default ConsistencyRuleConfigCard
