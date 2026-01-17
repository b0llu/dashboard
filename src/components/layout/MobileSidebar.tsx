import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar } from "./Sidebar"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { SheetTitle } from "@/components/ui/sheet"


export function MobileSidebar() {
    const [open, setOpen] = useState(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mr-2 md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[240px]">
                {/* Helper to fix accessibility warning for missing Title */}
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <Sidebar className="border-none w-full" />
            </SheetContent>
        </Sheet>
    )
}
