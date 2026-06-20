import { Card } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import type { Trade } from "@/types"
import { cn, isBreakevenTrade } from "@/utils"
import React, { useState } from "react"
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"

interface WinRateCardProps {
  extractedTrades: Trade[]
  className?: string
}

const WinRateCard: React.FC<WinRateCardProps> = ({ extractedTrades, className }) => {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null)

  let winRate = 0,
    won = 0,
    loss = 0,
    breakeven = 0
  if (extractedTrades && extractedTrades.length > 0) {
    won = extractedTrades.filter(
      (t) => parseFloat(t.realized?.replace(/[$,]/g, "") || "0") > 0
    ).length
    loss = extractedTrades.filter(
      (t) => parseFloat(t.realized?.replace(/[$,]/g, "") || "0") < 0
    ).length
    breakeven = extractedTrades.filter((trade) => isBreakevenTrade(trade)).length
    winRate = (won / extractedTrades.length) * 100
  }

  const hasNoTrades = !extractedTrades || extractedTrades.length === 0
  const total = extractedTrades?.length || 0

  const displayWon = hasNoTrades ? 1 : won
  const displayLoss = hasNoTrades ? 1 : loss
  const displayBreakeven = hasNoTrades ? 0 : breakeven
  const displayWinRate = hasNoTrades ? 0 : winRate

  const getDisplayNumber = (): number => {
    if (hasNoTrades) return 0
    if (hoveredSegment === "won") return won
    if (hoveredSegment === "loss") return loss
    if (hoveredSegment === "breakeven") return breakeven
    return total
  }

  const chartData = [{ won: displayWon, loss: displayLoss, breakeven: displayBreakeven }]
  const chartConfig = {
    won: { label: "Won", color: "var(--color-success)" },
    loss: { label: "Loss", color: "var(--color-danger)" },
    breakeven: { label: "B/E", color: "var(--color-muted)" }
  }

  const getLabelText = (): string => {
    if (hasNoTrades || !hoveredSegment) return ""
    if (hoveredSegment === "won") return chartConfig.won.label
    if (hoveredSegment === "loss") return chartConfig.loss.label
    if (hoveredSegment === "breakeven") return chartConfig.breakeven.label
    return ""
  }

  return (
    <Card
      className={cn(
        "flex max-h-full min-h-full flex-row items-start justify-between gap-4 p-2 text-xs font-medium",
        className
      )}
    >
      <div className="flex flex-col justify-between">
        <div className="text-card-foreground mb-2">Win Rate</div>
        <div className="text-foreground text-xl font-normal">{displayWinRate.toFixed(1)}%</div>
      </div>
      <div
        className="text-foreground flex flex-col items-center justify-center"
        onMouseLeave={() => setHoveredSegment(null)}
      >
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-20 w-20">
          <RadialBarChart
            data={chartData}
            endAngle={180}
            innerRadius={33}
            outerRadius={53}
            startAngle={0}
            onMouseLeave={() => setHoveredSegment(null)}
          >
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    const labelText = getLabelText()
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                        {labelText && (
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) - 10}
                            className="fill-foreground/60 pointer-events-none text-sm font-normal"
                          >
                            {labelText}
                          </tspan>
                        )}
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 4}
                          className="fill-foreground z-10 text-lg font-bold"
                        >
                          {getDisplayNumber()}
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </PolarRadiusAxis>
            <RadialBar
              dataKey="loss"
              stackId="a"
              cornerRadius={4}
              fill="var(--color-danger)"
              className="stroke-transparent stroke-8"
              opacity={hoveredSegment === null ? 1 : hoveredSegment === "loss" ? 1 : 0.3}
              onMouseEnter={() => setHoveredSegment("loss")}
              onMouseLeave={() => setHoveredSegment(null)}
            />
            <RadialBar
              dataKey="breakeven"
              stackId="a"
              cornerRadius={4}
              fill="var(--color-slate-400)"
              className="stroke-transparent stroke-8"
              opacity={hoveredSegment === null ? 1 : hoveredSegment === "breakeven" ? 1 : 0.3}
              onMouseEnter={() => setHoveredSegment("breakeven")}
              onMouseLeave={() => setHoveredSegment(null)}
            />
            <RadialBar
              dataKey="won"
              stackId="a"
              cornerRadius={4}
              fill="var(--color-success)"
              className="stroke-transparent stroke-8"
              opacity={hoveredSegment === null ? 1 : hoveredSegment === "won" ? 1 : 0.3}
              onMouseEnter={() => setHoveredSegment("won")}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          </RadialBarChart>
        </ChartContainer>
      </div>
    </Card>
  )
}

export default WinRateCard
