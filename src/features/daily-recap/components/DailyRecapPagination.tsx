import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import React from "react"

interface DailyRecapPaginationProps {
  currentPage: number
  totalPages: number
  onPrevious: () => void
  onNext: () => void
}

const DailyRecapPagination: React.FC<DailyRecapPaginationProps> = ({
  currentPage,
  totalPages,
  onPrevious,
  onNext
}) => {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center">
      <Button
        variant="outline"
        size="sm"
        onClick={onPrevious}
        disabled={currentPage === 1}
        className="h-7 px-2"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-muted-foreground min-w-15 text-center text-sm">
        {currentPage} / {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={onNext}
        disabled={currentPage === totalPages}
        className="h-7 px-2"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default DailyRecapPagination
