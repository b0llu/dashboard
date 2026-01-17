import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, AreaChart, Area, ComposedChart, Line } from "recharts"
import { ChartWrapper } from "@/components/shared/ChartWrapper"
import { KPICard } from "@/components/shared/KPICard"
import { SkeletonCard, SkeletonChart, SkeletonTable } from "@/components/shared/Skeleton"
import { ErrorState } from "@/components/shared/ErrorState"
import { Package, Truck, ClipboardList, AlertTriangle } from "lucide-react"
import { useCallback } from "react"
import { useApiQuery } from "@/hooks/useApiQuery"
import { generateInventoryData, generateTimeSeries } from "@/lib/mock-data"


const fetchWarehouseData = async () => {
    return {
        inventory: generateInventoryData(),
        shipments: generateTimeSeries(14, 200, 40),
        fulfillment: generateTimeSeries(7, 95, 3).map((d, i) => ({
            ...d,
            day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
            target: 95
        })),
        orders: Array.from({ length: 8 }).map(() => ({
            id: "ORD-" + Math.floor(Math.random() * 10000),
            item: ["Wireless Headset", "Ergonomic Chair", "Mechanical Keyboard", "Monitor Stand", "USB Hub", "Webcam HD"][Math.floor(Math.random() * 6)],
            status: ["Processing", "Shipped", "Delivered", "Pending"][Math.floor(Math.random() * 4)],
            quantity: Math.floor(Math.random() * 20) + 1,
            eta: Math.floor(Math.random() * 5) + 1 + "d"
        }))
    }
}

export function WarehouseDashboard() {
    const { data, isLoading, isError, error, refetch } = useApiQuery({
        queryFn: useCallback(() => fetchWarehouseData(), []),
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

    const getStatusClass = (status: string) => {
        if (status === "Delivered") return "bg-green-500/10 text-green-500"
        if (status === "Shipped") return "bg-blue-500/10 text-blue-500"
        if (status === "Processing") return "bg-purple-500/10 text-purple-500"
        return "bg-yellow-500/10 text-yellow-500"
    }

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard title="Total SKU Count" value="1,240" icon={Package} trend={{ value: 12, isPositive: true }} liveUpdate />
                <KPICard title="Low Stock Items" value="15" icon={AlertTriangle} trend={{ value: 5, isPositive: false }} />
                <KPICard title="In Transit" value="340" icon={Truck} description="Arriving today" liveUpdate />
                <KPICard title="Utilization" value="87%" icon={ClipboardList} description="High capacity" />
            </div>

            <div className="grid gap-4 lg:grid-cols-7">
                <ChartWrapper title="Inventory by Category" className="lg:col-span-4 h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.inventory} barSize={35}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                            <XAxis dataKey="category" fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }}
                                cursor={{ fill: "transparent" }}
                            />
                            <Legend />
                            <Bar dataKey="stock" name="Current Stock" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} animationDuration={800} />
                            <Bar dataKey="capacity" name="Capacity" fill="var(--color-muted-foreground)" opacity={0.2} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <ChartWrapper title="Fulfillment Rate %" className="lg:col-span-3 h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data.fulfillment}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                            <XAxis dataKey="day" fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <YAxis domain={[85, 100]} fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }}
                                cursor={{ fill: "transparent" }}
                            />
                            <Bar dataKey="value" name="Actual" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} animationDuration={600} />
                            <Line type="monotone" dataKey="target" name="Target" stroke="var(--color-chart-3)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </ChartWrapper>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
                <ChartWrapper title="Shipment Volume (14D)" className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data.shipments}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                            <XAxis dataKey="time" hide />
                            <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" />
                            <Tooltip contentStyle={{ backgroundColor: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: "8px" }} />
                            <Area type="monotone" dataKey="value" stroke="var(--color-chart-4)" fill="var(--color-chart-4)" fillOpacity={0.2} animationDuration={800} />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <div className="lg:col-span-2 border rounded-lg bg-card overflow-hidden h-[320px] flex flex-col">
                    <div className="p-4 border-b bg-muted/30 shrink-0">
                        <h3 className="font-semibold">Recent Orders</h3>
                    </div>
                    <div className="overflow-auto flex-1">
                        <table className="w-full text-sm">
                            <thead className="bg-card sticky top-0 border-b">
                                <tr>
                                    <th className="p-3 text-left font-medium">Order ID</th>
                                    <th className="p-3 text-left font-medium">Item</th>
                                    <th className="p-3 text-right font-medium">Qty</th>
                                    <th className="p-3 text-left font-medium">Status</th>
                                    <th className="p-3 text-right font-medium">ETA</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.orders.map((order: any, i: number) => (
                                    <tr key={i} className="border-t hover:bg-muted/30 transition-colors">
                                        <td className="p-3 font-mono text-xs">{order.id}</td>
                                        <td className="p-3">{order.item}</td>
                                        <td className="p-3 text-right">{order.quantity}</td>
                                        <td className="p-3">
                                            <span className={"px-2 py-1 rounded text-xs font-medium " + getStatusClass(order.status)}>{order.status}</span>
                                        </td>
                                        <td className="p-3 text-right text-muted-foreground">{order.eta}</td>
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
