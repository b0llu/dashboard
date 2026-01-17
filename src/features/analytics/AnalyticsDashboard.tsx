import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, PieChart, Pie, Cell } from "recharts"
import { ChartWrapper } from "@/components/shared/ChartWrapper"
import { KPICard } from "@/components/shared/KPICard"
import { SkeletonCard, SkeletonChart, SkeletonTable } from "@/components/shared/Skeleton"
import { ErrorState } from "@/components/shared/ErrorState"
import { Users, MousePointer2, TrendingUp, Globe } from "lucide-react"
import { useCallback } from "react"
import { useApiQuery } from "@/hooks/useApiQuery"
import { generateTrafficData, generateCategoricalData } from "@/lib/mock-data"

const COLORS = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"]


const fetchAnalyticsData = async () => {
    return {
        traffic: generateTrafficData(14),
        audience: [
            { subject: "Tech", A: 120, fullMark: 150 },
            { subject: "Finance", A: 98, fullMark: 150 },
            { subject: "Health", A: 86, fullMark: 150 },
            { subject: "Travel", A: 99, fullMark: 150 },
            { subject: "Food", A: 85, fullMark: 150 },
            { subject: "Games", A: 65, fullMark: 150 },
        ],
        sources: generateCategoricalData(["Organic", "Direct", "Referral", "Social", "Email"], 100, 500),
        sessions: Array.from({ length: 8 }).map(() => ({
            country: ["United States", "Germany", "United Kingdom", "India", "Canada", "France", "Japan", "Australia"][Math.floor(Math.random() * 8)],
            sessions: Math.floor(Math.random() * 5000) + 1000,
            bounce: (Math.random() * 30 + 20).toFixed(1) + "%",
            duration: Math.floor(Math.random() * 300 + 60) + "s"
        }))
    }
}

export function AnalyticsDashboard() {
    const { data, isLoading, isError, error, refetch } = useApiQuery({
        queryFn: useCallback(() => fetchAnalyticsData(), []),
        refetchInterval: 10000
    })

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
                    <SkeletonChart className="lg:col-span-3 h-[280px]" />
                    <SkeletonTable className="lg:col-span-3" />
                </div>
            </div>
        )
    }

    if (isError) {
        return <ErrorState message={error?.message} onRetry={refetch} />
    }

    if (!data) return null

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard title="Total Visitors" value="45,231" icon={Users} trend={{ value: 12, isPositive: true }} liveUpdate />
                <KPICard title="Unique Sessions" value="21,050" icon={Globe} trend={{ value: 5, isPositive: true }} liveUpdate />
                <KPICard title="Bounce Rate" value="42.3%" icon={TrendingUp} trend={{ value: 2, isPositive: false }} inverted />
                <KPICard title="Avg. Duration" value="4m 12s" icon={MousePointer2} description="vs 3m 40s" />
            </div>

            <div className="grid gap-4 lg:grid-cols-7">
                <ChartWrapper title="Traffic & Engagement (14D)" className="lg:col-span-4 h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data.traffic}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                            <XAxis dataKey="date" hide />
                            <YAxis yAxisId="left" fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <YAxis yAxisId="right" orientation="right" fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                            <Legend />
                            <Bar yAxisId="left" dataKey="visitors" name="Visitors" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} animationDuration={800} />
                            <Line yAxisId="right" type="monotone" dataKey="clicks" name="Clicks" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} animationDuration={1000} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <ChartWrapper title="Traffic Sources" className="lg:col-span-3 h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={data.sources} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value" animationDuration={800}>
                                {data.sources.map((_: any, index: number) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartWrapper>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
                <ChartWrapper title="Audience Interests" className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data.audience}>
                            <PolarGrid stroke="var(--color-border)" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
                            <Radar name="Interest" dataKey="A" stroke="var(--color-chart-3)" fill="var(--color-chart-3)" fillOpacity={0.4} animationDuration={800} />
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                        </RadarChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <div className="lg:col-span-2 border rounded-lg bg-card overflow-hidden h-[320px] flex flex-col">
                    <div className="p-4 border-b bg-muted/30 shrink-0">
                        <h3 className="font-semibold">Sessions by Country</h3>
                    </div>
                    <div className="overflow-auto flex-1">
                        <table className="w-full text-sm">
                            <thead className="bg-card sticky top-0 border-b">
                                <tr>
                                    <th className="p-3 text-left font-medium">Country</th>
                                    <th className="p-3 text-right font-medium">Sessions</th>
                                    <th className="p-3 text-right font-medium">Bounce</th>
                                    <th className="p-3 text-right font-medium">Duration</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.sessions.map((row: any, i: number) => (
                                    <tr key={i} className="border-t hover:bg-muted/30 transition-colors">
                                        <td className="p-3">{row.country}</td>
                                        <td className="p-3 text-right font-mono">{row.sessions.toLocaleString()}</td>
                                        <td className="p-3 text-right">{row.bounce}</td>
                                        <td className="p-3 text-right text-muted-foreground">{row.duration}</td>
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
