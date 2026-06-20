import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import * as SelectPrimitive from "@radix-ui/react-select"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

// Core type definitions for the Halyrd dashboard

export interface Trade {
  asset: string
  side: "Buy" | "Sell"
  dateStart: string
  dateEnd: string
  realized: string
  maxRR: string | number
  risk: number
  entry: number
  closeAvg: number
  initialSL: number
  rowIndex: number
}

export interface Session {
  id: string | null
  balance: number | null
  realizedPnL: number | null
  capital: number | null
  lastUpdated: string | null
}

// Halyrd agent lifecycle: Paper trading -> Eligible -> Live -> Demoted.
// Single-valued by construction — never a list or combination of statuses.
export type AgentStatus = "Paper trading" | "Eligible" | "Live" | "Demoted"

export interface AgentStrategy {
  name: string
  version: string
}

export interface Agent {
  id: string
  name: string
  status: AgentStatus
  phase: string
  market_mode: string
  last_heartbeat: string
  strategy: AgentStrategy
  watchlist: string[]
}

export type JournalEntryType = "risk_veto" | "skip" | "fill" | "trade" | "status" | "note"

export interface JournalEntry {
  id: string
  ts: string
  type: JournalEntryType
  tags: string[]
  body: string
  pair?: string
}

export interface WatchlistToken {
  symbol: string
  logoUrl: string
}

export type EvaluationPreset = "Conservative" | "Balanced" | "Aggressive" | "Custom"

export interface ChallengeConfiguration {
  profitTarget: number
  dailyDrawdown: number
  maxDrawdown: number
  maxDrawdownType: "static" | "trailing" | "trailing_scaling"
  requireProfitableDays: number
  minTradingDays: number
  consistencyRule: number
}

export interface PerformanceStats {
  averageRR: number
  averageProfit: number
  averageLoss: number
  worstLoss: number
  bestWin: number
  tradesPerDay: number
  winRate: number
  profitFactor: number
  sharpeRatio: number
  maxConsecutiveWins: number
  maxConsecutiveLosses: number
}

export interface Objectives {
  profitTarget: {
    current: number
    target: number
    percentage: number
  }
  dailyDrawdown: {
    current: number
    max: number
    percentage: number
  }
  maxDrawdown: {
    current: number
    max: number
    percentage: number
  }
  consistencyRule: {
    current: number
    target: number
    percentage: number
  }
}

export interface ThemeContextType {
  theme: "light" | "dark" | "system"
  setTheme: (theme: "light" | "dark" | "system") => void
}

export interface DailyRecap {
  date: string
  trades: Trade[]
  totalPnL: number
  winRate: number
  totalTrades: number
}

export interface PaginationState {
  currentPage: number
  totalPages: number
  itemsPerPage: number
  totalItems: number
}

// Component prop types
export interface ButtonProps {
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
  children: React.ReactNode
  onClick?: () => void
}

export interface CardProps {
  className?: string
  children: React.ReactNode
}

export interface BadgeProps {
  className?: string
  variant?: "default" | "secondary" | "destructive" | "outline" | "buy" | "sell"
  children: React.ReactNode
  asChild?: boolean
}

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
  type?: string
}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  className?: string
}

export interface CheckboxProps extends React.ComponentPropsWithoutRef<
  typeof CheckboxPrimitive.Root
> {
  className?: string
}

export interface SelectProps {
  className?: string
  children: React.ReactNode
  value?: string
  onValueChange?: (value: string) => void
  size?: "default" | "sm"
}

export interface SelectTriggerProps extends React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Trigger
> {
  className?: string
  size?: "default" | "sm"
  children: React.ReactNode
}

export interface SelectContentProps extends React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Content
> {
  className?: string
  children: React.ReactNode
  position?: "popper" | "item-aligned"
}

export interface TooltipProps {
  children: React.ReactNode
  content: React.ReactNode
  delayDuration?: number
}

export interface TooltipProviderProps {
  delayDuration?: number
  children: React.ReactNode
}

export interface TooltipContentProps extends React.ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Content
> {
  className?: string
  sideOffset?: number
  children: React.ReactNode
}

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> {
  className?: string
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
}

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  max?: number
}

export interface PaginationProps {
  className?: string
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export interface DropdownMenuProps {
  children: React.ReactNode
  className?: string
}

export interface DropdownMenuContentProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
> {
  className?: string
  sideOffset?: number
}

export interface DropdownMenuItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> {
  className?: string
  inset?: boolean
}

export interface DropdownMenuCheckboxItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.CheckboxItem
> {
  className?: string
  children: React.ReactNode
  checked?: boolean
}

export interface DropdownMenuRadioItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.RadioItem
> {
  className?: string
  children: React.ReactNode
}

export interface DropdownMenuLabelProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Label
> {
  className?: string
  inset?: boolean
}

export interface StatusBadgeProps {
  status: AgentStatus
  className?: string
}

export interface ThemeToggleButtonProps {
  theme?: "light" | "dark"
  showLabel?: boolean
  variant?: "circle" | "circle-blur" | "gif" | "polygon"
  start?: "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right"
  url?: string
  className?: string
  onClick?: () => void
}

export interface ChartConfig {
  [key: string]: {
    label?: string
    icon?: React.ComponentType<any>
    color?: string
    theme?: {
      light?: string
      dark?: string
    }
  }
}

export interface ChartContainerProps {
  id?: string
  className?: string
  children: React.ReactNode
  config: ChartConfig
}

export interface ChartTooltipContentProps {
  active?: boolean
  payload?: any[]
  className?: string
  indicator?: "dot" | "line" | "dashed"
  hideLabel?: boolean
  hideIndicator?: boolean
  label?: string
  labelFormatter?: (value: any, payload: any) => React.ReactNode
  labelClassName?: string
  formatter?: (value: any, name: any, item: any, index: number, payload: any) => React.ReactNode
  color?: string
  nameKey?: string
  labelKey?: string
}

export interface ChartLegendContentProps {
  className?: string
  hideIcon?: boolean
  payload?: any[]
  verticalAlign?: "top" | "bottom"
  nameKey?: string
}

export interface ProgressBarProps {
  progress: number
  height?: number
  filledColor?: string
  emptyColor?: string
  className?: string
}

// Store state interfaces
export interface AppStore {
  // State
  extractedTrades: Trade[]
  sessionData: Session
  config: ChallengeConfiguration
  objectives: any
  agent: Agent
  journal: JournalEntry[]
  watchlist: WatchlistToken[]
  closedTrades: number
  tradeFloor: number
  windowDayElapsed: number
  windowDays: number
  activePreset: EvaluationPreset

  // Trade actions
  setExtractedTrades: (trades: Trade[]) => void
  resetTrades: () => void

  // Session actions
  setSessionData: (sessionData: Session) => void

  // Agent actions
  setAgent: (agent: Agent) => void

  // Journal actions
  prependJournalEntry: (entry: JournalEntry) => void

  // Configuration actions
  setConfig: (config: ChallengeConfiguration) => void
  resetConfig: () => void
  updateChallengeConfig: (newConfig: Partial<ChallengeConfiguration>) => void

  // Objectives actions
  resetObjectives: () => void
  updateObjective: (objectiveKey: string, status: boolean) => void
  updateBreakingRule: (ruleKey: string, broken: boolean) => void
  updateEvaluationProgress: (progress: Partial<{
    closedTrades: number
    tradeFloor: number
    windowDayElapsed: number
    windowDays: number
    activePreset: EvaluationPreset
  }>) => void
  getChallengeStatus: () => string
}
