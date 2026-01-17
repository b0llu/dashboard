import { cn } from "@/lib/utils"

interface SkeletonProps {
    className?: string
    style?: React.CSSProperties
}

export function Skeleton({ className, style }: SkeletonProps) {
    return (
        <div className={cn("animate-pulse rounded-md bg-muted", className)} style={style} />
    )
}

export function SkeletonCard({ className }: { className?: string }) {
    return (
        <div className={cn("rounded-lg border bg-card p-6 space-y-3", className)}>
            <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
            </div>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-20" />
        </div>
    )
}

export function SkeletonChart({ className }: { className?: string }) {
    return (
        <div className={cn("rounded-lg border bg-card p-6", className)}>
            <Skeleton className="h-5 w-40 mb-4" />
            <div className="flex items-end gap-2 h-[200px]">
                {Array.from({ length: 12 }).map((_, i) => (
                    <Skeleton key={i} className="flex-1" style={{ height: `${30 + Math.random() * 70}%` }} />
                ))}
            </div>
        </div>
    )
}

export function SkeletonTable({ className }: { className?: string }) {
    return (
        <div className={cn("rounded-lg border bg-card overflow-hidden", className)}>
            <div className="p-4 border-b bg-muted/30">
                <Skeleton className="h-5 w-32" />
            </div>
            <div className="p-4 space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-16 ml-auto" />
                    </div>
                ))}
            </div>
        </div>
    )
}
