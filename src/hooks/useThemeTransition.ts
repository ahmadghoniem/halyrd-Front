import { useCallback } from "react"

export const useThemeTransition = () => {
  const startTransition = useCallback((updateFn: () => void) => {
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      document.startViewTransition(updateFn)
    } else {
      updateFn()
    }
  }, [])

  return { startTransition }
}
