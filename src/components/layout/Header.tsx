import { MobileSidebar } from "./MobileSidebar"
import { DashboardSwitcher } from "./DashboardSwitcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { SystemStatus } from "@/components/shared/SystemStatus"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-4">
                    <MobileSidebar />
                    <span className="font-semibold text-lg hidden md:block">Nexus Dashboard</span>
                    <DashboardSwitcher />
                </div>

                <div className="flex items-center gap-4">
                    <SystemStatus className="hidden lg:flex" />
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}
