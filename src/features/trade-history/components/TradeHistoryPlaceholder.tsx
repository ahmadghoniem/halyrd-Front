import { FileText } from "lucide-react"
import React from "react"

const TradeHistoryPlaceholder: React.FC = () => {
  return (
    <div className="relative">
      <div className="text-muted-foreground border-border grid grid-cols-8 gap-4 border-b px-4 py-3 text-sm leading-none font-medium">
        <div>Asset</div>
        <div>Side</div>
        <div>Date Start</div>
        <div>Date End</div>
        <div>R/R</div>
        <div>Risk %</div>
        <div>Realized</div>
        <div>Held Time</div>
      </div>

      <div className="relative py-8">
        <div className="space-y-2">
          {[0.2, 0.15, 0.12, 0.09, 0.06].map((opacity, rowIndex) => (
            <div
              key={rowIndex}
              className="border-border grid grid-cols-8 gap-4 rounded-lg border px-4 py-3"
              style={{ opacity }}
            >
              {Array.from({ length: 8 }).map((_, cellIndex) => (
                <div key={cellIndex} className="bg-muted h-4 rounded"></div>
              ))}
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="mb-4 opacity-30">
            <FileText className="text-primary h-12 w-12" strokeWidth={1.5} />
          </div>

          <h3 className="text-foreground mb-2 text-base font-medium">No trades recorded</h3>

          <p className="text-muted-foreground text-sm">
            Sync Rewynd with FxReplay to see trade details.
          </p>
        </div>
      </div>
    </div>
  )
}

export default TradeHistoryPlaceholder
