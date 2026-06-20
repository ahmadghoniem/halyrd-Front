import { Badge } from "@/components/ui/badge"
import type { JournalEntry, JournalEntryType } from "@/types"
import { cn } from "@/utils"
import { Activity, ArrowLeftRight, Ban, FileText, ShieldAlert } from "lucide-react"
import React from "react"

const TYPE_ICONS: Record<JournalEntryType, React.ComponentType<{ className?: string }>> = {
  risk_veto: ShieldAlert,
  skip: Ban,
  fill: ArrowLeftRight,
  trade: ArrowLeftRight,
  status: Activity,
  note: FileText
}

interface JournalEntryItemProps {
  entry: JournalEntry
}

const JournalEntryItem: React.FC<JournalEntryItemProps> = ({ entry }) => {
  const Icon = TYPE_ICONS[entry.type]
  const isRiskVeto = entry.type === "risk_veto"

  const time = new Date(entry.ts).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  })

  return (
    <div
      className={cn(
        "bg-muted/30 border-border relative rounded-lg border p-2",
        isRiskVeto && "border-l-2 border-l-destructive bg-accent-danger/30"
      )}
    >
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className={cn("h-3.5 w-3.5 shrink-0", isRiskVeto ? "text-destructive" : "text-muted-foreground/70")} />
          <Badge variant={isRiskVeto ? "destructive" : "secondary"} className="uppercase">
            {entry.type.replace("_", " ")}
          </Badge>
          {entry.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <span className="text-muted-foreground/70 shrink-0 font-mono text-xs">{time}</span>
      </div>
      <p className="text-foreground/90 text-sm">
        {entry.body}
        {entry.pair && <span className="text-muted-foreground/70"> · {entry.pair}</span>}
      </p>
    </div>
  )
}

export default JournalEntryItem
