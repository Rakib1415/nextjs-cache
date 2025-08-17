"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, BarChart3, Users, Settings, FileText, X, Shield, CreditCard, Bell } from "lucide-react"
import Link from "next/link"
import { usePathname } from 'next/navigation'

interface SidebarProps {
    isOpen: boolean
    onClose: () => void
    isCollapsed: boolean
}

const sidebarGroups = [
    {
        title: "Overview",
        items: [
            { icon: Home, label: "Dashboard", href: "/admin/dashboard" },
            { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
        ],
    },
    {
        title: "Management",
        items: [
            { icon: Users, label: "Users", href: "/users" },
            { icon: Users, label: "Posts", href: "/admin/posts" },
            { icon: FileText, label: "Reports", href: "/reports" },
            { icon: CreditCard, label: "Billing", href: "/billing" },
        ],
    },
    {
        title: "System",
        items: [
            { icon: Shield, label: "Security", href: "/security" },
            { icon: Bell, label: "Notifications", href: "/notifications" },
            { icon: Settings, label: "Settings", href: "/settings" },
        ],
    },
]

export function Sidebar({ isOpen, onClose, isCollapsed }: SidebarProps) {
    const pathname = usePathname()

    return (
        <>
            {/* Desktop sidebar */}
            <div
                className={cn(
                    "hidden lg:flex lg:flex-col lg:bg-card lg:border-r lg:border-border transition-all duration-300 ease-in-out",
                    isCollapsed ? "lg:w-16" : "lg:w-64",
                )}
            >
                <SidebarContent isCollapsed={isCollapsed} pathname={pathname} />
            </div>

            {/* Mobile sidebar */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:hidden",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                )}
            >
                <div className="flex items-center justify-between px-6 h-[73px] border-b border-border">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-primary-foreground font-bold text-sm">AC</span>
                        </div>
                        <span className="font-semibold text-foreground">Acme Corp</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
                <div className="flex-1 p-4">
                    <SidebarNavigation isCollapsed={false} pathname={pathname} />
                </div>
            </div>
        </>
    )
}

function SidebarContent({ isCollapsed, pathname }: { isCollapsed: boolean; pathname: string }) {
    return (
        <div className="flex flex-col h-full">
            {/* Company logo and name */}
            <div
                className={cn(
                    "flex items-center h-[73px] border-b border-border transition-all duration-300 ease-in-out flex-shrink-0",
                    isCollapsed ? "justify-center px-4" : "justify-start px-6",
                )}
            >
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-sm">AC</span>
                    </div>
                    {!isCollapsed && (
                        <span className="font-semibold text-foreground transition-opacity duration-300 ease-in-out">Acme Corp</span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-hidden">
                <div
                    className={cn(
                        "h-full overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent transition-all duration-300 ease-in-out",
                        isCollapsed ? "p-2" : "px-6 py-4",
                    )}
                >
                    <SidebarNavigation isCollapsed={isCollapsed} pathname={pathname} />
                </div>
            </div>
        </div>
    )
}

function SidebarNavigation({ isCollapsed, pathname }: { isCollapsed: boolean; pathname: string }) {
    return (
        <nav className="space-y-6">
            {sidebarGroups.map((group, groupIndex) => (
                <div key={group.title} className="space-y-2">
                    {!isCollapsed && (
                        <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{group.title}</h3>
                    )}

                    {isCollapsed && groupIndex > 0 && <div className="border-t border-border mx-2" />}

                    <div className="space-y-1">
                        {group.items.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center w-full px-3 py-2 text-sm font-medium rounded-md text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 ease-in-out",
                                    item.href === pathname && "bg-accent text-accent-foreground",
                                    isCollapsed ? "justify-center px-2" : "justify-start",
                                )}
                                title={isCollapsed ? item.label : undefined}
                            >
                                <item.icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                                {!isCollapsed && <span className="transition-opacity duration-300 ease-in-out">{item.label}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    )
}
