import { ThemeProvider } from "@/components/theme-provider"
import { DashboardProvider } from "@/features/dashboard/DashboardContext"
import { DashboardShell } from "@/components/layout/DashboardShell"
import { DashboardPage } from "@/features/dashboard/DashboardPage"
import { Toaster } from "@/components/ui/sonner"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <DashboardProvider>
        <DashboardShell>
          <DashboardPage />
          <Toaster />
        </DashboardShell>
      </DashboardProvider>
    </ThemeProvider>
  )
}

export default App
