import { Button } from "@/components/ui/button"
import { cn } from "@/utils"
import React from "react"

interface DrawdownTypeSelectorProps {
  value: "static" | "trailing" | "trailing_scaling"
  onChange: (value: "static" | "trailing" | "trailing_scaling") => void
}

const DrawdownTypeSelector: React.FC<DrawdownTypeSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant={value === "static" ? "default" : "outline"}
        onClick={() => onChange("static")}
        className="min-w-20 flex-1 p-1 px-0 font-semibold capitalize"
      >
        Static
      </Button>
      <div
        className={cn(
          "bg-input/30 border-border flex h-9 flex-row items-center gap-1.5 rounded-lg border"
        )}
      >
        <span className="pl-2 text-sm font-semibold select-none">Trail</span>
        <div className="bg-input relative m-0.5 flex rounded-md">
          <div
            className={cn(
              "bg-primary absolute inset-0 z-0 rounded-md transition-all duration-250 ease-in-out",
              value === "trailing"
                ? "translate-x-0"
                : value === "trailing_scaling"
                  ? "translate-x-[calc(100%-1px)]"
                  : "translate-x-0 opacity-0"
            )}
            style={{ width: "calc(50% - 0.5px)" }}
          />
          <button
            onClick={() => onChange("trailing")}
            className="relative z-10 flex flex-1 items-center justify-center rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-250"
          >
            <span
              className={cn(
                "transition-all duration-250",
                value === "trailing"
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Fixed
            </span>
          </button>
          <button
            onClick={() => onChange("trailing_scaling")}
            className="relative z-10 flex flex-1 items-center justify-center rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-250"
          >
            <span
              className={cn(
                "transition-all duration-250",
                value === "trailing_scaling"
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Scaling
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default DrawdownTypeSelector
