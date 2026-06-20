import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import StatusBadge from "@/components/ui/status-badge"
import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton"
import AgentWatchlistGroup from "@/features/agent-watchlist/components/AgentWatchlistGroup"
import { useTheme } from "@/hooks/useTheme"
import { useThemeTransition } from "@/hooks/useThemeTransition"
import useAppStore from "@/store/useAppStore"
import { ArrowUpRight, Settings } from "lucide-react"
import React from "react"

interface HeaderProps {
  showConfiguration: boolean
  onToggleConfiguration: () => void
}

const Header: React.FC<HeaderProps> = ({ showConfiguration, onToggleConfiguration }) => {
  const { isDark, toggleTheme } = useTheme()
  const { startTransition } = useThemeTransition()
  const agent = useAppStore((state) => state.agent)

  const handleThemeToggle = (): void => {
    startTransition(() => {
      toggleTheme()
    })
  }

  return (
    <>
      <div className="border-border/50 bg-card mb-2 flex w-full items-center justify-between rounded-lg border p-2.5">
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-foreground text-lg font-semibold">{agent.name}</h1>
            <span className="text-muted-foreground text-xs">
              {agent.strategy.name} · v{agent.strategy.version}
            </span>
          </div>
          <Badge variant="outline" className="uppercase">
            {agent.market_mode}
          </Badge>
          <StatusBadge status={agent.status} />
          {agent.status === "Eligible" && (
            <Button variant="outline" size="sm" disabled className="h-8 px-3 text-xs font-medium">
              <ArrowUpRight className="mr-1.5 h-3 w-3" />
              Promote to live
            </Button>
          )}
          <AgentWatchlistGroup />
          {/* reserved slot: track-record proof link */}
          <div />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={showConfiguration ? "default" : "outline"}
            size="sm"
            onClick={onToggleConfiguration}
            className="h-8 px-3 text-xs font-medium"
          >
            <Settings className="mr-1.5 h-3 w-3" />
            Configuration
          </Button>

          <ThemeToggleButton
            theme={isDark ? "dark" : "light"}
            variant="circle-blur"
            start="top-right"
            onClick={handleThemeToggle}
            className="h-8 w-8"
          />
        </div>
      </div>
    </>
  )
}

export default Header
