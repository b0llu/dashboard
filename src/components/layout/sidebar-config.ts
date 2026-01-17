import { BarChart3, Box, LineChart, ShoppingCart, TrendingUp, Users, Wallet, Activity, Package, LayoutDashboard, Settings, Bell } from "lucide-react"
import type { DashboardPersona } from "@/features/dashboard/DashboardContext"

type SidebarItem = {
    label: string
    icon: typeof LayoutDashboard
    active?: boolean
}

export const SIDEBAR_ITEMS: Record<DashboardPersona, SidebarItem[]> = {
    stock: [
        { label: "Portfolio Overview", icon: Wallet, active: true },
        { label: "Market Watch", icon: TrendingUp },
        { label: "Technical Analysis", icon: LineChart },
        { label: "News Feed", icon: Bell },
    ],
    warehouse: [
        { label: "Inventory Levels", icon: Box, active: true },
        { label: "Incoming Orders", icon: ShoppingCart },
        { label: "Shipments", icon: Package },
        { label: "Warehouse Map", icon: LayoutDashboard },
    ],
    analytics: [
        { label: "Traffic Overview", icon: Activity, active: true },
        { label: "User Audience", icon: Users },
        { label: "Conversion Goals", icon: BarChart3 },
        { label: "Settings", icon: Settings },
    ],
    settings: [
        { label: "General Settings", icon: Settings, active: true },
        { label: "Account Security", icon: Wallet },
        { label: "App Preferences", icon: LayoutDashboard },
    ]
}
