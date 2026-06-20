import { Separator } from "@/components/ui/separator"
import { Calendar } from "lucide-react"
import React from "react"

interface DailyRecapPlaceholderItemProps {}

const DailyRecapPlaceholderItem: React.FC<DailyRecapPlaceholderItemProps> = () => {
  return (
    <div className="border-muted-foreground/15 bg-muted/15 rounded-lg border p-2.5 opacity-50">
      <div className="mb-1 flex h-13 items-start justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <Calendar className="text-muted-foreground/50 h-4 w-4" />
            <div className="flex items-center gap-1"></div>
          </div>
          <div className="text-muted-foreground/50 flex items-center gap-1 text-lg"></div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-muted-foreground/50 text-xs">Return</span>
          <div className="text-muted-foreground/50 flex items-center gap-1 text-base"></div>
        </div>
      </div>
      <Separator orientation="horizontal" className="mb-2" />
      <div className="text-muted-foreground/50 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="text-muted-foreground/50 ml-2">trades</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="text-muted-foreground/50 ml-10">W/R</span>
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-muted-foreground/50">R/R</span>
        </div>
      </div>
    </div>
  )
}

interface DailyRecapPlaceholderProps {
  count?: number
  keyPrefix?: string
  includeWrapper?: boolean
}

const DailyRecapPlaceholder: React.FC<DailyRecapPlaceholderProps> = ({
  count = 3,
  keyPrefix = "placeholder",
  includeWrapper = true
}) => {
  const placeholderItems = Array.from({ length: count }).map((_, index) => (
    <DailyRecapPlaceholderItem key={`${keyPrefix}-${index}`} />
  ))

  if (includeWrapper) {
    return <div className="space-y-2">{placeholderItems}</div>
  }

  return <>{placeholderItems}</>
}

export default DailyRecapPlaceholder
