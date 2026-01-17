import { Area, AreaChart, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { ChartWrapper } from "@/components/shared/ChartWrapper"
import { KPICard } from "@/components/shared/KPICard"
import { SkeletonCard, SkeletonChart, SkeletonTable } from "@/components/shared/Skeleton"
import { ErrorState } from "@/components/shared/ErrorState"
import { DollarSign, Wallet, TrendingUp, Activity } from "lucide-react"
import { useState, useCallback } from "react"
import { useApiQuery } from "@/hooks/useApiQuery"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"

const COLORS = [
    "var(--color-chart-1)",
    "var(--color-chart-2)",
    "var(--color-chart-3)",
    "var(--color-chart-4)",
    "var(--color-chart-5)",
]

// Generate proper date labels
const generateDateLabels = (days: number) => {
    const labels = []
    const today = new Date()
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        labels.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }))
    }
    return labels
}

// Simulated API fetch function
const fetchStockData = async (days: number) => {
    const dateLabels = generateDateLabels(days)
    return {
        area: dateLabels.map((date, i) => ({
            date,
            value: 4800 + Math.sin(i * 0.3) * 200 + Math.random() * 100
        })),
        donut: [
            { name: "Tech", value: 35 + Math.floor(Math.random() * 5) },
            { name: "Energy", value: 20 + Math.floor(Math.random() * 5) },
            { name: "Crypto", value: 15 + Math.floor(Math.random() * 3) },
            { name: "Bonds", value: 18 + Math.floor(Math.random() * 3) },
            { name: "Real Estate", value: 12 + Math.floor(Math.random() * 3) },
        ],
        transactions: Array.from({ length: 8 }).map((_, i) => ({
            id: "TXN-" + (1000 + Math.floor(Math.random() * 9000)),
            asset: ["AAPL", "GOOGL", "TSLA", "MSFT", "AMZN", "NVDA", "META", "BRK.B"][i % 8],
            type: Math.random() > 0.5 ? "BUY" : "SELL",
            shares: Math.floor(Math.random() * 50) + 1,
            price: (Math.random() * 500 + 100).toFixed(2),
            time: Math.floor(Math.random() * 59) + 1 + "m ago"
        })),
        topStocks: [
            { name: "NVDA", change: (Math.random() * 6 - 1).toFixed(1) },
            { name: "AAPL", change: (Math.random() * 4 - 1).toFixed(1) },
            { name: "TSLA", change: (Math.random() * 5 - 2).toFixed(1) },
            { name: "MSFT", change: (Math.random() * 3).toFixed(1) },
            { name: "AMZN", change: (Math.random() * 4 - 1).toFixed(1) },
        ]
    }
}

export function StockDashboard() {
    const [period, setPeriod] = useState("30")

    const { data, isLoading, isError, error, refetch } = useApiQuery({
        queryFn: useCallback(() => fetchStockData(parseInt(period)), [period]),
        refetchInterval: 15000,
    })

    // Loading State
    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
                <div className="grid gap-4 lg:grid-cols-7">
                    <SkeletonChart className="lg:col-span-4 h-[350px]" />
                    <SkeletonChart className="lg:col-span-3 h-[350px]" />
                </div>
                <div className="grid gap-4 lg:grid-cols-3">
                    <SkeletonChart className="lg:col-span-3 h-[320px]" />
                    <SkeletonTable className="lg:col-span-3" />
                </div>
            </div>
        )
    }

    // Error State
    if (isError) {
        return <ErrorState message={error?.message} onRetry={refetch} />
    }

    if (!data) return null

    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Total Portfolio Value"
                    value="$125,316.34"
                    icon={Wallet}
                    trend={{ value: 12.5, isPositive: true }}
                    description="vs last week"
                    liveUpdate
                />
                <KPICard
                    title="Day Change"
                    value="+$1,240.50"
                    icon={TrendingUp}
                    trend={{ value: 1.2, isPositive: true }}
                    description="today"
                    liveUpdate
                />
                <KPICard
                    title="Available Cash"
                    value="$12,450.00"
                    icon={DollarSign}
                    description="10% allocation"
                />
                <KPICard
                    title="Trading Volume"
                    value="14.2M"
                    icon={Activity}
                    trend={{ value: 5.2, isPositive: false }}
                    description="vs yesterday"
                    liveUpdate
                />
            </div>

            {/* Charts Row */}
            <div className="grid gap-4 lg:grid-cols-7">
                <div className="lg:col-span-4 border rounded-lg bg-card">
                    <div className="flex items-center justify-between p-4 border-b">
                        <h3 className="font-semibold">Portfolio Performance</h3>
                        <Select value={period} onValueChange={setPeriod}>
                            <SelectTrigger className="w-24 h-8 text-xs">
                                <span>{period}D</span>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="7">7D</SelectItem>
                                <SelectItem value="14">14D</SelectItem>
                                <SelectItem value="30">30D</SelectItem>
                                <SelectItem value="90">90D</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="p-4 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.area} margin={{ left: 0, right: 10 }}>
                                <defs>
                                    <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                <XAxis
                                    dataKey="date"
                                    stroke="var(--color-muted-foreground)"
                                    fontSize={11}
                                    tickLine={false}
                                    axisLine={false}
                                    interval={Math.floor(data.area.length / 6)}
                                />
                                <YAxis
                                    stroke="var(--color-muted-foreground)"
                                    fontSize={11}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(v) => "$" + (v / 1000).toFixed(1) + "k"}
                                    width={50}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }}
                                    formatter={(value: any) => ["$" + (Number(value) || 0).toFixed(2), "Value"]}
                                />
                                <Area type="monotone" dataKey="value" stroke="var(--color-chart-1)" strokeWidth={2} fill="url(#colorPortfolio)" animationDuration={800} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <ChartWrapper title="Asset Allocation" className="lg:col-span-3 h-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={data.donut} cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={2} dataKey="value" animationDuration={800}>
                                {data.donut.map((_: any, index: number) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartWrapper>
            </div>

            {/* Bottom Row */}
            <div className="grid gap-4 lg:grid-cols-3">
                <ChartWrapper title="Top Movers" className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.topStocks} layout="vertical" margin={{ left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={50} tickLine={false} axisLine={false} fontSize={12} stroke="var(--color-muted-foreground)" />
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                            <Bar dataKey="change" fill="var(--color-chart-2)" radius={[0, 4, 4, 0]} animationDuration={600} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <div className="lg:col-span-2 border rounded-lg bg-card overflow-hidden h-[320px] flex flex-col">
                    <div className="p-4 border-b bg-muted/30 shrink-0">
                        <h3 className="font-semibold">Recent Transactions</h3>
                    </div>
                    <div className="overflow-auto flex-1">
                        <table className="w-full text-sm">
                            <thead className="bg-card sticky top-0 border-b">
                                <tr>
                                    <th className="p-3 text-left font-medium">Asset</th>
                                    <th className="p-3 text-left font-medium">Type</th>
                                    <th className="p-3 text-right font-medium">Shares</th>
                                    <th className="p-3 text-right font-medium">Price</th>
                                    <th className="p-3 text-right font-medium">Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.transactions.map((tx: any, i: number) => (
                                    <tr key={i} className="border-t hover:bg-muted/30 transition-colors">
                                        <td className="p-3 font-mono font-medium">{tx.asset}</td>
                                        <td className="p-3">
                                            <span className={"px-2 py-1 rounded text-xs font-medium " + (tx.type === "BUY" ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-red-500/10 text-red-600 dark:text-red-400")}>
                                                {tx.type}
                                            </span>
                                        </td>
                                        <td className="p-3 text-right">{tx.shares}</td>
                                        <td className="p-3 text-right font-mono">${tx.price}</td>
                                        <td className="p-3 text-right text-muted-foreground">{tx.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
