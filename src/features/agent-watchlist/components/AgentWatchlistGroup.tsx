import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import useAppStore from "@/store/useAppStore"
import { cn } from "@/utils"
import { Plus } from "lucide-react"
import React from "react"

const DISPLAY_CAP = 5

interface AgentWatchlistGroupProps {
  className?: string
}

const AgentWatchlistGroup: React.FC<AgentWatchlistGroupProps> = ({ className }) => {
  const watchlist = useAppStore((state) => state.watchlist) || []

  const visible = watchlist.slice(0, DISPLAY_CAP)
  const overflowCount = watchlist.length - visible.length

  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((token, index) => (
        <Avatar
          key={token.symbol}
          className={cn("h-7 w-7 ring-2 ring-card", index > 0 && "-ml-2")}
        >
          <AvatarImage src={token.logoUrl} alt={token.symbol} />
          <AvatarFallback>{token.symbol.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}
      {overflowCount > 0 && (
        <Badge
          variant="secondary"
          className="-ml-2 h-7 w-7 justify-center rounded-full p-0 ring-2 ring-card"
        >
          +{overflowCount}
        </Badge>
      )}
      <div
        className="-ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dashed border-border bg-transparent text-muted-foreground ring-2 ring-card"
        aria-hidden="true"
      >
        <Plus className="h-3.5 w-3.5" />
      </div>
    </div>
  )
}

export default AgentWatchlistGroup
