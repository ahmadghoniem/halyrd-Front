import useAppStore from "@/store/useAppStore"
import React from "react"
import { usePerformanceStats } from "../hooks/usePerformanceStats"
import BalanceAndRealizedPnlCard from "./BalanceAndRealizedPnlCard"
import CurrentStreakCard from "./CurrentStreakCard"
import LossesSummaryCard from "./LossesSummaryCard"
import ProfitFactorCard from "./ProfitFactorCard"
import TraderExpectancyCard from "./TraderExpectancyCard"
import TradesPerDayCard from "./TradesPerDayCard"
import WinRateCard from "./WinRateCard"
import WinsSummaryCard from "./WinsSummaryCard"

const PerformanceDashboard: React.FC = () => {
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const sessionData = useAppStore((state) => state.sessionData) || {
    id: null,
    capital: 0,
    realizedPnL: 0,
    balance: 0
  }

  const stats = usePerformanceStats(extractedTrades)

  return (
    <div className="grid grid-cols-8 gap-2 *:max-h-17.5">
      <BalanceAndRealizedPnlCard
        displayData={sessionData}
        className="col-span-full lg:col-span-4"
      />
      <WinRateCard extractedTrades={extractedTrades} className="col-span-full lg:col-span-2" />
      <TradesPerDayCard stats={stats} className="col-span-full lg:col-span-1" />
      <ProfitFactorCard extractedTrades={extractedTrades} className="col-span-full lg:col-span-1" />
      <LossesSummaryCard stats={stats} className="col-span-full lg:col-span-3" />
      <WinsSummaryCard stats={stats} className="col-span-full lg:col-span-3" />
      <TraderExpectancyCard
        extractedTrades={extractedTrades}
        className="col-span-full lg:col-span-1"
      />
      <CurrentStreakCard
        extractedTrades={extractedTrades}
        className="col-span-full lg:col-span-1"
      />
    </div>
  )
}

export default PerformanceDashboard
