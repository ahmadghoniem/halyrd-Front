import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import useAppStore from "@/store/useAppStore"
import { cn } from "@/utils"
import React from "react"
import JournalEntryItem from "./JournalEntryItem"

interface AgentJournalFeedProps {
  className?: string
}

const AgentJournalFeed: React.FC<AgentJournalFeedProps> = ({ className }) => {
  const journal = useAppStore((state) => state.journal) || []

  return (
    <Card className={cn("col-span-2 w-full", className)}>
      <CardHeader className="pb-1">
        <div className="flex items-center gap-2">
          <CardTitle className="text-foreground text-lg font-medium">Agent Journal</CardTitle>
          <span className="bg-success h-1.5 w-1.5 shrink-0 rounded-full" />
        </div>
      </CardHeader>
      <CardContent>
        {journal.length > 0 ? (
          <div className="hide-scrollbar max-h-100 space-y-2 overflow-y-auto">
            {journal.map((entry) => (
              <JournalEntryItem key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="text-muted-foreground/70 flex h-20 items-center justify-center text-sm">
            No journal activity yet
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default AgentJournalFeed
