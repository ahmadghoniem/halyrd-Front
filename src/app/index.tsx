import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import DailyRecapView from "@/features/daily-recap/components/DailyRecapView"
import ObjectivesDashboard from "@/features/objectives-tracking/components/ObjectivesDashboard"
import EquityCurveChart from "@/features/performance-chart/components/EquityCurveChart"
import PerformanceDashboard from "@/features/performance-metrics/components/PerformanceDashboard"
import TradeHistoryTable from "@/features/trade-history/components/TradeHistoryTable"
import { useState } from "react"
import SettingsDashboard from "./SettingsDashboard"
import { ThemeProvider } from "./providers/ThemeProvider"

const App: React.FC = () => {
  const [showConfiguration, setShowConfiguration] = useState<boolean>(false)

  const handleToggleConfiguration = (): void => {
    setShowConfiguration(!showConfiguration)
  }

  return (
    <ThemeProvider>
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
                <DailyRecapView />
                <Footer />
              </div>
            </div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
