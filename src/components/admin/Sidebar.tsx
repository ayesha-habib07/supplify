'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, Users } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'
interface SidebarProps {
    className?: string; // <- allow optional className
}
const menu = [
    {
        title: 'Dashboard',
        href: '/admin',
        icon: LayoutDashboard,
    },
    {
        title: 'Products',
        href: '/admin/otherpages/products',
        icon: Package,
    },
    {
        title: 'Users',
        href: '/admin/users',
        icon: Users,
    },
]

export default function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()

    return (
        <aside
            className="
        h-[calc(100vh-5rem)]
        w-16 sm:w-60
        shrink-0
        border-r
        bg-background
        transition-all
        pt-5
      "
        >
            {/* Brand */}
            <div className="flex h-16 items-center justify-center sm:justify-start px-4 font-semibold">
                <span className="hidden sm:block">Admin</span>
            </div>


            {/* <Separator /> */}

            {/* Navigation */}
            <nav className="flex flex-col gap-2 p-2">
                {menu.map((item) => {
                    const active = pathname === item.href
                    const Icon = item.icon

                    return (
                        <Tooltip key={item.href}>
                            <TooltipTrigger asChild>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                        active
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-muted'
                                    )}
                                >
                                    <Icon className="h-5 w-5 shrink-0" />
                                    <span className="hidden sm:inline">
                                        {item.title}
                                    </span>

                                </Link>

                            </TooltipTrigger>

                            {/* Tooltip only when collapsed */}
                            <TooltipContent side="right" className="sm:hidden">
                                {item.title}
                            </TooltipContent>
                            <Separator />
                        </Tooltip>
                    )
                })}
            </nav>
        </aside>
    )
}
