'use client'

import Sidebar from '../../components/admin/Sidebar'
import Header from '../../components/admin/Header'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <Sidebar className="w-64 h-full pt-20" /> {/* adjust width as needed */}

            {/* Right side */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="h-20 border-b bg-background">
                    <Header />
                </div>

                {/* Main content */}
                <main className="flex-1 overflow-auto p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
