import { createContext, useContext, useState, type ReactNode } from "react"

export type DashboardPersona = "stock" | "warehouse" | "analytics" | "settings"

interface DashboardContextType {
    persona: DashboardPersona
    setPersona: (persona: DashboardPersona) => void
    activeView: string
    setActiveView: (view: string) => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: ReactNode }) {
    const [persona, setPersona] = useState<DashboardPersona>("stock")
    const [activeView, setActiveView] = useState<string>("Overview")

    return (
        <DashboardContext.Provider value={{ persona, setPersona, activeView, setActiveView }}>
            {children}
        </DashboardContext.Provider>
    )
}

export function useDashboard() {
    const context = useContext(DashboardContext)
    if (!context) throw new Error("useDashboard must be used within DashboardProvider")
    return context
}
