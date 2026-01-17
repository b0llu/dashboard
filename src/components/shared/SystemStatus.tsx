import { useState, useEffect } from "react"
import { Circle, RefreshCw, Clock } from "lucide-react"

interface SystemStatusProps {
    className?: string
}

export function SystemStatus({ className }: SystemStatusProps) {
    const [lastUpdate, setLastUpdate] = useState(new Date())
    const [apiStatus, setApiStatus] = useState<"connected" | "degraded" | "error">("connected")

    // Simulate API health check
    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdate(new Date())
            // 90% healthy, 8% degraded, 2% error
            const rand = Math.random()
            if (rand > 0.98) setApiStatus("error")
            else if (rand > 0.9) setApiStatus("degraded")
            else setApiStatus("connected")
        }, 10000)
        return () => clearInterval(interval)
    }, [])

    const statusConfig = {
        connected: { color: "bg-green-500", label: "All Systems Operational" },
        degraded: { color: "bg-yellow-500", label: "Degraded Performance" },
        error: { color: "bg-red-500", label: "Service Disruption" }
    }

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    }

    return (
        <div className={"flex items-center gap-4 text-xs text-muted-foreground " + (className || "")}>
            <div className="flex items-center gap-2">
                <Circle className={"h-2 w-2 fill-current " + statusConfig[apiStatus].color.replace("bg-", "text-")} />
                <span className="hidden sm:inline">{statusConfig[apiStatus].label}</span>
            </div>
            <div className="flex items-center gap-1.5 border-l pl-4">
                <Clock className="h-3 w-3" />
                <span>Last sync: {formatTime(lastUpdate)}</span>
            </div>
            <button
                onClick={() => setLastUpdate(new Date())}
                className="p-1 hover:bg-muted rounded transition-colors"
                title="Refresh data"
            >
                <RefreshCw className="h-3 w-3" />
            </button>
        </div>
    )
}
