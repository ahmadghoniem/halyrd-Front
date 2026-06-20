import rewyndIcon from "@/assets/icon.png"
import { Button } from "@/components/ui/button"
import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton"
import { useTheme } from "@/hooks/useTheme"
import { useThemeTransition } from "@/hooks/useThemeTransition"
import useAppStore from "@/store/useAppStore"
import { Settings } from "lucide-react"
import React from "react"

interface HeaderProps {
  showConfiguration: boolean
  onToggleConfiguration: () => void
}

const Header: React.FC<HeaderProps> = ({ showConfiguration, onToggleConfiguration }) => {
  const { isDark, toggleTheme } = useTheme()
  const { startTransition } = useThemeTransition()
  const capital = useAppStore((state) => state.sessionData.capital)
  const sessionData = useAppStore((state) => state.sessionData)

  const sessionId = sessionData?.id
  const formattedCapital = capital && `${(capital / 1000).toFixed(0)}K`
  const shortSessionId = sessionId && sessionId.slice(-8)

  let headerText = sessionId && `#${shortSessionId}`
  if (sessionId && capital) headerText += ` - $${formattedCapital}`



  const handleThemeToggle = (): void => {
    startTransition(() => {
      toggleTheme()
    })
  }

  return (
    <>
      <div className="border-border/50 bg-card mb-2 flex w-full items-center justify-between rounded-lg border p-2.5">
        <div className="flex items-center gap-3">
          <img
            src={rewyndIcon}
            alt="Rewynd"
            className="h-8 w-8 shrink-0"
            style={{ filter: isDark ? "none" : "invert(1)" }}
          />
          <div className="bg-border/50 h-4 w-px"></div>
          {headerText && (
            <h1 className="text-foreground text-lg font-semibold uppercase">{headerText}</h1>
          )}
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
