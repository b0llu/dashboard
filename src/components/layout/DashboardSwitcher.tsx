import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDashboard, type DashboardPersona } from "@/features/dashboard/DashboardContext"
import { TrendingUp, Package, BarChart3, Settings } from "lucide-react"

const DASHBOARD_OPTIONS: { value: DashboardPersona; label: string; icon: typeof TrendingUp }[] = [
    { value: "stock", label: "Stock Trading", icon: TrendingUp },
    { value: "warehouse", label: "Warehouse Ops", icon: Package },
    { value: "analytics", label: "Retail Analytics", icon: BarChart3 },
    { value: "settings", label: "Settings", icon: Settings },
]

export function DashboardSwitcher() {
    const { persona, setPersona } = useDashboard()
    const current = DASHBOARD_OPTIONS.find(o => o.value === persona)

    return (
        <Select value={persona} onValueChange={(v) => setPersona(v as DashboardPersona)}>
            <SelectTrigger className="w-[180px]">
                <div className="flex items-center gap-2">
                    {current && <current.icon className="h-4 w-4" />}
                    <span>{current?.label}</span>
                </div>
            </SelectTrigger>
            <SelectContent>
                {DASHBOARD_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                        <div className="flex items-center gap-2">
                            <opt.icon className="h-4 w-4" />
                            <span>{opt.label}</span>
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
