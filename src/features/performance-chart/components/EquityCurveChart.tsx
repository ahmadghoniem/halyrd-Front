import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import useAppStore from "@/store/useAppStore"
import { formatCurrency, simpleFormatCurrency } from "@/utils"
import React from "react"
import { Area, AreaChart, CartesianGrid, ReferenceDot, XAxis, YAxis } from "recharts"
import { useChartData } from "../hooks/useChartData"

interface CustomActiveDotProps {
  cx?: number
  cy?: number
}

const CustomActiveDot: React.FC<CustomActiveDotProps> = ({ cx, cy }) => {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={6}
      fill={"var(--primary)"}
      stroke={"var(--primary)"}
      strokeWidth={2}
    />
  )
}

export default function EquityCurveChart(): React.ReactElement {
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const sessionData = useAppStore((state) => state.sessionData) || { capital: 0 }
  const initialCapital = sessionData.capital || 0

  const { chartData, hasActualData, transitionIndex } = useChartData(
    extractedTrades,
    initialCapital
  )

  const chartConfig = hasActualData && {
    cumulativePnL: {
      label: "Total Equity",
      color: "hsl(var(--chart-1))"
    }
  }

  const hasLiveSegment = transitionIndex !== null
  // Paper slice is the whole series when paper-only, otherwise everything up
  // to and including the transition point.
  const paperData = hasLiveSegment ? chartData.slice(0, transitionIndex! + 1) : chartData
  // Live slice starts one point before the first live point (the transition
  // point itself) so the two strokes visually connect with no gap.
  const liveData = hasLiveSegment ? chartData.slice(transitionIndex!) : []
  const promotionPoint = hasLiveSegment ? chartData[transitionIndex!] : null

  const maxPnL = Math.max(...chartData.map((d) => d.cumulativePnL))
  const minPnL = Math.min(...chartData.map((d) => d.cumulativePnL))

  const calculateYAxisDomain = (): (number | "auto")[] => {
    if (chartData.length === 0) return [0, "auto"]
    const range = maxPnL - minPnL
    const center = (maxPnL + minPnL) / 2
    if (range < Math.abs(center) * 0.05) {
      const padding = Math.max(range * 0.2, 50)
      return [minPnL - padding, maxPnL + padding]
    }
    const padding = range * 0.1
    return [minPnL - padding, maxPnL + padding]
  }

  const yAxisDomain = calculateYAxisDomain()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Equity Curve</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {!hasActualData && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div className="bg-background/80 rounded-lg px-4 py-2 backdrop-blur-sm">
                <p className="text-muted-foreground text-sm font-medium">
                  No equity history yet — the agent hasn&apos;t logged a snapshot.
                </p>
              </div>
            </div>
          )}
          <div className={!hasActualData ? "pointer-events-none opacity-40" : ""}>
            <ChartContainer config={chartConfig}>
              <AreaChart accessibilityLayer data={chartData} margin={{ left: 12, right: 12 }}>
                <CartesianGrid vertical={false} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={simpleFormatCurrency}
                  domain={yAxisDomain}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  interval={0}
                  ticks={Array.from(new Set(chartData.map((d) => d.date)))}
                  tickFormatter={(value: string) => {
                    if (!value) return ""
                    const [, month, day] = value.split("-")
                    return `${parseInt(month)}/${parseInt(day)}`
                  }}
                />
                <ChartTooltip
                  cursor={false}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="bg-muted min-w-48 space-y-1 rounded-lg p-3 shadow-lg">
                          <div className="border-muted-foreground/10 flex items-center justify-between border-b pb-1">
                            <p className="text-sm font-medium">
                              {new Date(label).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric"
                              })}
                            </p>
                            <div className="flex">
                              <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs font-semibold">
                                #{data.tradeNumber}
                              </span>
                            </div>
                          </div>
                          <div>
                            <p
                              className={`text-sm font-bold ${data.cumulativePnL >= 0 ? "text-success" : "text-danger"}`}
                            >
                              {`Total Equity: ${formatCurrency(data.cumulativePnL)}`}
                            </p>
                            <p
                              className={`text-sm font-medium ${data.tradePnL >= 0 ? "text-success" : "text-danger"}`}
                            >
                              {`Realized PnL: ${data.tradePnL > 0 ? "+" : data.tradePnL < 0 ? "-" : ""}${formatCurrency(Math.abs(data.tradePnL))}`}
                            </p>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <defs>
                  <linearGradient id="fillEquityCurvePaper" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--muted-foreground)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="var(--muted-foreground)" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="fillEquityCurveLive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success)" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="var(--success)" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                {/* Paper-phase segment: desaturated, dashed — reads as "simulated". */}
                <Area
                  data={paperData}
                  dataKey="cumulativePnL"
                  type="monotone"
                  fill="url(#fillEquityCurvePaper)"
                  fillOpacity={0.4}
                  stroke="var(--muted-foreground)"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={({ cx, cy }) => (
                    <circle cx={cx} cy={cy} r={4} fill="var(--muted-foreground)" />
                  )}
                  activeDot={<CustomActiveDot />}
                  isAnimationActive={false}
                />
                {/* Live-phase segment (when present): solid success stroke — reads as "real". */}
                {hasLiveSegment && (
                  <Area
                    data={liveData}
                    dataKey="cumulativePnL"
                    type="monotone"
                    fill="url(#fillEquityCurveLive)"
                    fillOpacity={0.4}
                    stroke="var(--success)"
                    strokeWidth={2}
                    dot={({ cx, cy }) => <circle cx={cx} cy={cy} r={4} fill="var(--success)" />}
                    activeDot={<CustomActiveDot />}
                    isAnimationActive={false}
                  />
                )}
                {/* Promotion marker at the paper -> live transition. No HWM marker. */}
                {promotionPoint && (
                  <ReferenceDot
                    x={promotionPoint.date}
                    y={promotionPoint.cumulativePnL}
                    r={5}
                    fill="var(--success)"
                    stroke="var(--background)"
                    strokeWidth={2}
                    isFront
                  />
                )}
              </AreaChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
