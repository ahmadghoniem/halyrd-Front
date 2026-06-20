import AppShell from "@/app/AppShell"
import { ThemeProvider } from "@/app/providers/ThemeProvider"
import BacktestPage from "@/app/pages/BacktestPage"
import ConsolePage from "@/app/pages/ConsolePage"
import ResearchPage from "@/app/pages/ResearchPage"
import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import "./index.css"

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <ConsolePage /> },
      { path: "research", element: <ResearchPage /> },
      { path: "backtest", element: <BacktestPage /> }
    ]
  }
])

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
)
