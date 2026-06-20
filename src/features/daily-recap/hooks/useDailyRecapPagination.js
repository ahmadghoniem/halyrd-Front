import { useCallback, useEffect, useState } from "react"

export const useDailyRecapPagination = (data, itemsPerPage = 3) => {
  const [currentPage, setCurrentPage] = useState(1)

  // Reset to page 1 when data length changes
  useEffect(() => {
    setCurrentPage(1)
  }, [data.length])

  const totalPages = Math.ceil(data.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage)

  const goToPrevious = useCallback(() => {
    setCurrentPage((prev) => Math.max(1, prev - 1))
  }, [])

  const goToNext = useCallback(() => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
  }, [totalPages])

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPrevious,
    goToNext
  }
}
