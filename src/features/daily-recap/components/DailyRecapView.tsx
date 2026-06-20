import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import useAppStore from "@/store/useAppStore"
import { cn } from "@/utils"
import React from "react"
import { useDailyRecap } from "../hooks/useDailyRecap"
import { useDailyRecapPagination } from "../hooks/useDailyRecapPagination"
import DailyRecapItem from "./DailyRecapItem"
import DailyRecapPagination from "./DailyRecapPagination"
import DailyRecapPlaceholder from "./DailyRecapPlaceholder"

interface DailyRecapViewProps {
  className?: string
}

const DailyRecapView: React.FC<DailyRecapViewProps> = ({ className }) => {
  const extractedTrades = useAppStore((state) => state.extractedTrades) || []
  const sessionData = useAppStore((state) => state.sessionData)
  const dailyData = useDailyRecap(extractedTrades, sessionData)

  const DAYS_PER_PAGE = 3
  const {
    currentPage,
    totalPages,
    currentItems: currentDays,
    goToPrevious,
    goToNext
  } = useDailyRecapPagination(dailyData, DAYS_PER_PAGE)

  return (
    <Card className={cn("col-span-2 w-full", className)}>
      <CardHeader className="pb-1">
        <div className="flex items-center justify-between">
          <CardTitle className="text-foreground text-lg font-medium">Daily Recap</CardTitle>
          <DailyRecapPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevious={goToPrevious}
            onNext={goToNext}
          />
        </div>
      </CardHeader>
      <CardContent>
        {dailyData.length > 0 ? (
          <div className="space-y-2">
            {currentDays.map((day) => (
              <DailyRecapItem key={day.dateKey} day={day} />
            ))}
            <DailyRecapPlaceholder
              count={DAYS_PER_PAGE - currentDays.length}
              keyPrefix="placeholder"
              includeWrapper={false}
            />
          </div>
        ) : (
          <DailyRecapPlaceholder count={DAYS_PER_PAGE} keyPrefix="placeholder-empty" />
        )}
      </CardContent>
    </Card>
  )
}

export default DailyRecapView
