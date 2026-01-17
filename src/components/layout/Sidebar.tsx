import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import { useDashboard } from "@/features/dashboard/DashboardContext"
import { SIDEBAR_ITEMS } from "./sidebar-config"


import { useEffect } from "react"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Sidebar({ className }: SidebarProps) {
    const { persona, activeView, setActiveView } = useDashboard()
    const items = SIDEBAR_ITEMS[persona]

    // Sync effect not strictly needed if we assume default "Overview" matches first item usually,
    // but better to sync with first item label:
    useEffect(() => {
        if (!items.find(i => i.label === activeView)) {
            setActiveView(items[0]?.label || "Overview")
        }
    }, [persona, items, activeView, setActiveView])

    return (
        <div className={cn("pb-12 min-h-screen border-r bg-sidebar", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight text-sidebar-foreground">
                        Nexus Dashboard
                    </h2>
                    <div className="space-y-1">
                        {items.map((item) => (
                            <Button
                                key={item.label}
                                variant={activeView === item.label ? "secondary" : "ghost"}
                                onClick={() => setActiveView(item.label)}
                                className={cn(
                                    "w-full justify-start",
                                    activeView === item.label
                                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                                )}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                {item.label}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
