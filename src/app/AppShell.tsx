import Sidebar from "@/components/layout/Sidebar"
import { Outlet } from "react-router"

export default function AppShell() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  )
}
