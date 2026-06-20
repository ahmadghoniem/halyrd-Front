import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import Pagination from "@/components/ui/pagination"
import useAppStore from "@/store/useAppStore"
import { cn, parseTradeDate, preprocessTradeData } from "@/utils"
import { Eye, EyeOff } from "lucide-react"
import React, { useCallback, useMemo, useState } from "react"
import TradeHistoryPlaceholder from "./TradeHistoryPlaceholder"
import TradeHistoryRow from "./TradeHistoryRow"

interface TradeHistoryTableProps {
  className?: string
}

interface TableState {
  visibleColumns: {
    asset: boolean
    side: boolean
    dateStart: boolean
    dateEnd: boolean
    rr: boolean
    risk: boolean
    realized: boolean
    duration: boolean
  }
  showFilter: boolean
  currentPage: number
}

interface ColumnDefinition {
  key: string
  label: string
}

const TradeHistoryTable: React.FC<TradeHistoryTableProps> = ({ className }) => {
  const tradesData = useAppStore((state) => state.extractedTrades)
  const sessionData = useAppStore((state) => state.sessionData)
  const accountBalance = sessionData?.balance || 0

  const [tableState, setTableState] = useState<TableState>({
    visibleColumns: {
      asset: true,
      dateStart: true,
      dateEnd: true,
      rr: true,
      risk: true,
      realized: true,
      duration: true
    },
    showFilter: false,
    currentPage: 1
  })

  const { visibleColumns, showFilter, currentPage } = tableState
  const columnDefinitions = useMemo<ColumnDefinition[]>(
    () => [
      { key: "asset", label: "Asset" },
      { key: "side", label: "Side" },
      { key: "dateStart", label: "Date Start" },
      { key: "dateEnd", label: "Date End" },
      { key: "rr", label: "R/R" },
      { key: "risk", label: "Risk %" },
      { key: "realized", label: "Realized" },
      { key: "duration", label: "Time Held" }
    ],
    []
  )

  const processedTrades = useMemo(() => {
    const processed = preprocessTradeData(tradesData, accountBalance)
    return processed.sort((a, b) => {
      const dateA = parseTradeDate(a.dateEnd || a.dateStart)
      const dateB = parseTradeDate(b.dateEnd || b.dateStart)
      return dateB.getTime() - dateA.getTime()
    })
  }, [tradesData, accountBalance])

  const toggleColumn = useCallback((column: string) => {
    setTableState((prev) => ({
      ...prev,
      visibleColumns: {
        ...prev.visibleColumns,
        [column]: !prev.visibleColumns[column as keyof typeof prev.visibleColumns]
      }
    }))
  }, [])

  const toggleFilter = useCallback(() => {
    setTableState((prev) => ({
      ...prev,
      showFilter: !prev.showFilter
    }))
  }, [])

  const handlePageChange = useCallback((page: number) => {
    setTableState((prev) => ({
      ...prev,
      currentPage: page
    }))
  }, [])

  const pageSize = 5
  const totalPages = Math.ceil(processedTrades.length / pageSize)
  const paginatedTrades = processedTrades.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  return (
    <Card className={cn("h-full justify-start", className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-foreground flex items-center gap-2 text-lg font-medium">
            Trade History
            {processedTrades.length > 0 &&
              ` (${processedTrades.length} ${processedTrades.length === 1 ? "trade" : "trades"})`}
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleFilter}
              disabled={processedTrades.length === 0}
              className="flex items-center gap-2"
            >
              {showFilter ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showFilter ? "Hide" : "Show"} Filters
            </Button>
          </div>
        </div>

        {showFilter && (
          <div className="bg-accent/30 text-muted-foreground border-border mt-4 rounded-lg border p-2">
            <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
              {columnDefinitions.map(({ key, label }) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={key}
                    checked={visibleColumns[key as keyof typeof visibleColumns]}
                    onCheckedChange={() => toggleColumn(key)}
                  />
                  <label
                    htmlFor={key}
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        {processedTrades.length > 0 ? (
          <div className="flex h-full flex-col justify-between overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-border border-b">
                  {columnDefinitions.map(
                    (column) =>
                      visibleColumns[column.key as keyof typeof visibleColumns] && (
                        <th
                          key={column.key}
                          className="text-muted-foreground p-2.5 text-left text-sm font-medium"
                        >
                          {column.label}
                        </th>
                      )
                  )}
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {paginatedTrades.map((trade, index) => (
                  <TradeHistoryRow
                    key={index + (currentPage - 1) * pageSize}
                    trade={trade}
                    visibleColumns={visibleColumns}
                  />
                ))}
              </tbody>
            </table>
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        ) : (
          <TradeHistoryPlaceholder />
        )}
      </CardContent>
    </Card>
  )
}

export default TradeHistoryTable
