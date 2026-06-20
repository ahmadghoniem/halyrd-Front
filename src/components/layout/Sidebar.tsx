import { cn } from "@/utils"
import { Activity, BarChart3, ChevronLeft, ChevronRight, FlaskConical, LayoutDashboard } from "lucide-react"
import { useEffect, useState } from "react"
import { NavLink, useLocation, type NavLinkRenderProps } from "react-router"

const collapsedByDefault = (pathname: string): boolean => {
  if (pathname === "/research" || pathname === "/backtest") return false
  return true
}

export default function Sidebar() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState<boolean>(collapsedByDefault(location.pathname))
  const [overridden, setOverridden] = useState<boolean>(false)

  useEffect(() => {
    if (!overridden) setCollapsed(collapsedByDefault(location.pathname))
  }, [location.pathname, overridden])

  const handleToggle = (): void => {
    setOverridden(true)
    setCollapsed((prev) => !prev)
  }

  const navLinkClass = ({ isActive }: NavLinkRenderProps) =>
    cn(
      "relative flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors",
      collapsed && "justify-center px-0",
      isActive
        ? "bg-primary/15 text-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-primary"
        : "text-muted-foreground hover:bg-accent/40"
    )

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-border bg-card p-2.5 transition-[width]",
        collapsed ? "w-14" : "w-56"
      )}
    >
      <div className={cn("flex items-center gap-2.5 px-2 py-2", collapsed && "justify-center px-0")}>
        <div className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-md bg-primary">
          <Activity className="h-4 w-4 text-card" />
        </div>
        {!collapsed && <span className="text-base font-medium text-foreground">Halyrd</span>}
      </div>

      <nav className="mt-4 flex flex-col gap-0.5">
        <NavLink to="/" end className={navLinkClass}>
          <LayoutDashboard className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span>Console</span>}
        </NavLink>
        <NavLink to="/research" className={navLinkClass}>
          <FlaskConical className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span>Strategy Research</span>}
        </NavLink>
        <NavLink to="/backtest" className={navLinkClass}>
          <BarChart3 className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span>Backtesting</span>}
        </NavLink>
      </nav>

      <div className="mt-auto flex flex-col gap-1.5 border-t border-border pt-3">
        {!collapsed && (
          <div className="flex flex-col gap-1.5">
            {/* TODO: wire to live health */}
            <div className="flex items-center gap-2 px-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground">API</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">42ms</span>
            </div>
            <div className="flex items-center gap-2 px-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground">BSC RPC</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">42.1M</span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex items-center justify-center rounded-md border border-border py-1.5 text-muted-foreground hover:bg-accent/40"
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>
    </aside>
  )
}
