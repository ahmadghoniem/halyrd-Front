import SettingsDashboard from "@/app/SettingsDashboard"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import AgentJournalFeed from "@/features/agent-journal/components/AgentJournalFeed"
import ObjectivesDashboard from "@/features/objectives-tracking/components/ObjectivesDashboard"
import EquityCurveChart from "@/features/performance-chart/components/EquityCurveChart"
import PerformanceDashboard from "@/features/performance-metrics/components/PerformanceDashboard"
import TradeHistoryTable from "@/features/trade-history/components/TradeHistoryTable"
import { useState } from "react"

const ConsolePage: React.FC = () => {
  const [showConfiguration, setShowConfiguration] = useState<boolean>(false)

  const handleToggleConfiguration = (): void => {
    setShowConfiguration(!showConfiguration)
  }

  return (
    <div className="bg-background mx-auto min-h-screen transition-colors duration-200">
      <main className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full px-2 py-4">
          <Header
            showConfiguration={showConfiguration}
            onToggleConfiguration={handleToggleConfiguration}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[75%_25%]">
            <div className="flex flex-col gap-2">
              <PerformanceDashboard />
              <EquityCurveChart />
              <TradeHistoryTable />
            </div>
            <div className="flex flex-col gap-2 pl-2">
              {showConfiguration ? <SettingsDashboard /> : <ObjectivesDashboard />}
              <AgentJournalFeed />
              <Footer />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ConsolePage
