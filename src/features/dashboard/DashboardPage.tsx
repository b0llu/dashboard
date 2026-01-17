import { useDashboard } from "./DashboardContext"
import { StockDashboard } from "@/features/finance/StockDashboard"
import { WarehouseDashboard } from "@/features/inventory/WarehouseDashboard"
import { AnalyticsDashboard } from "@/features/analytics/AnalyticsDashboard"
import { SettingsPage } from "@/features/settings/SettingsPage"

export function DashboardPage() {
    const { persona } = useDashboard()

    switch (persona) {
        case "stock":
            return <StockDashboard />
        case "warehouse":
            return <WarehouseDashboard />
        case "analytics":
            return <AnalyticsDashboard />
        case "settings":
            return <SettingsPage />
        default:
            return <StockDashboard />
    }
}
