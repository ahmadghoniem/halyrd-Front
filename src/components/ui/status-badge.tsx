import { Badge } from "@/components/ui/badge"
import type { StatusBadgeProps } from "@/types"
import { cn } from "@/utils"

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const getStatusConfig = (status: StatusBadgeProps["status"]) => {
    switch (status) {
      case "Paper trading":
        return {
          label: "Paper trading",
          variant: "secondary" as const,
          dotColor: "bg-muted-foreground",
          className: ""
        }
      case "Eligible":
        return {
          label: "Eligible",
          variant: "outline" as const,
          dotColor: "bg-primary",
          className: ""
        }
      case "Live":
        return {
          label: "Live",
          variant: "buy" as const,
          dotColor: "bg-success",
          className: "bg-accent-success text-accent-success-foreground"
        }
      case "Demoted":
        return {
          label: "Demoted",
          variant: "sell" as const,
          dotColor: "bg-danger",
          className: "bg-accent-danger text-accent-danger-foreground"
        }

      default:
        return {
          label: "Unknown",
          variant: "secondary" as const,
          dotColor: "bg-muted-foreground",
          className: ""
        }
    }
  }

  const config = getStatusConfig(status)

  return (
    <Badge
      variant={config.variant}
      className={cn(
        "flex items-center gap-1.5 px-2 py-1 text-xs font-medium",
        config.className,
        className
      )}
    >
      <div className={cn("h-2 w-2 rounded-full", config.dotColor)} />
      {config.label}
    </Badge>
  )
}

export default StatusBadge
