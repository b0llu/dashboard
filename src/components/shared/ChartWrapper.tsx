import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ChartWrapperProps {
    title: string
    description?: string
    children: ReactNode
    className?: string
    action?: ReactNode
}

export function ChartWrapper({ title, description, children, className, action }: ChartWrapperProps) {
    return (
        <Card className={cn("flex flex-col", className)}>
            <CardHeader className="flex flex-col space-y-1.5 md:flex-row md:items-center md:justify-between md:space-y-0">
                <div className="grid gap-1">
                    <CardTitle className="text-base font-semibold leading-none tracking-tight">{title}</CardTitle>
                    {description && <CardDescription>{description}</CardDescription>}
                </div>
                {action && <div className="flex items-center space-x-2">{action}</div>}
            </CardHeader>
            <CardContent className="flex-1 pb-4">
                {children}
            </CardContent>
        </Card>
    )
}
