"use client"

import Link from "next/link"
import { Book, Brain, Code, MessageSquare, LayoutDashboard } from "lucide-react"

const navItems = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard
    },
    { name: "AI Tutor", href: "/tutor", icon: MessageSquare },
    { name: "Concepts", href: "/concepts", icon: Brain },
    { name: "Problems", href: "/problems", icon: Code },
    { name: "Practice", href: "/practice", icon: Book },
]

export function Sidebar() {
    return (
        <div className="w-64 border-r h-screen p-6 bg-background">
            <h1 className="text-xl font-bold mb-8">DSA Tutor</h1>

            <nav className="space-y-4">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 text-sm hover:bg-muted p-2 rounded-md"
                    >
                        <item.icon size={18} />
                        {item.name}
                    </Link>
                ))}
            </nav>
        </div>
    )
}