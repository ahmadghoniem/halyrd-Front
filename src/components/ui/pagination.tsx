import type { PaginationProps } from "@/types"
import { cn } from "@/utils"
import { Button } from "./button"

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className
}) => {
  return (
    <div className={cn("mt-4 flex items-center justify-center gap-2 select-none", className)}>
      {currentPage > 1 ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        >
          Prev
        </Button>
      ) : (
        <span style={{ width: 64, display: "inline-block" }} aria-hidden="true"></span>
      )}

      {Array.from({ length: totalPages }, (_, i) => (
        <Button
          key={i}
          size="sm"
          variant={currentPage === i + 1 ? "default" : "outline"}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </Button>
      ))}

      {currentPage < totalPages ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        >
          Next
        </Button>
      ) : (
        <span style={{ width: 64, display: "inline-block" }} aria-hidden="true"></span>
      )}
    </div>
  )
}

export default Pagination
