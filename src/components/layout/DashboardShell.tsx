import { type ReactNode } from "react"
import { Header } from "./Header"

interface DashboardShellProps {
    children: ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="p-6">
                {children}
            </main>
        </div>
    )
}
