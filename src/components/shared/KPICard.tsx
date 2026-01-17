import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { useEffect, useState } from "react"

interface KPICardProps {
    title: string
    value: string
    icon: LucideIcon
    trend?: { value: number; isPositive: boolean }
    description?: string
    liveUpdate?: boolean
    inverted?: boolean
}

export function KPICard({
    title,
    value,
    icon: Icon,
    trend,
    description,
    liveUpdate = false,
    inverted = false
}: KPICardProps) {
    const [displayValue, setDisplayValue] = useState(value)
    const [animatedTrend, setAnimatedTrend] = useState(trend?.value || 0)

    // Live update simulation
    useEffect(() => {
        if (!liveUpdate) return
        const interval = setInterval(() => {
            const numericPart = parseFloat(value.replace(/[^0-9.-]/g, ""))
            const change = (Math.random() - 0.5) * numericPart * 0.002
            const newValue = numericPart + change

            if (value.startsWith("$")) {
                setDisplayValue("$" + newValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
            } else if (value.endsWith("%")) {
                setDisplayValue(newValue.toFixed(1) + "%")
            } else if (value.includes("M")) {
                setDisplayValue(newValue.toFixed(1) + "M")
            } else {
                setDisplayValue(newValue.toLocaleString("en-US", { maximumFractionDigits: 0 }))
            }

            if (trend) {
                setAnimatedTrend(prev => prev + (Math.random() - 0.5) * 0.2)
            }
        }, 3000)
        return () => clearInterval(interval)
    }, [liveUpdate, value, trend])

    const trendColor = trend
        ? (inverted ? !trend.isPositive : trend.isPositive)
            ? "text-green-600 dark:text-green-400"
            : "text-red-600 dark:text-red-400"
        : ""

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold transition-all duration-300">{displayValue}</div>
                {(trend || description) && (
                    <div className="flex items-center gap-1 mt-1">
                        {trend && (
                            <>
                                {trend.isPositive ? (
                                    <TrendingUp className={"h-3 w-3 " + trendColor} />
                                ) : (
                                    <TrendingDown className={"h-3 w-3 " + trendColor} />
                                )}
                                <span className={"text-xs font-medium " + trendColor}>
                                    {animatedTrend.toFixed(1)}%
                                </span>
                            </>
                        )}
                        {description && (
                            <span className="text-xs text-muted-foreground">{description}</span>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
