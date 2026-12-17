'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Package, MessageSquare,
  Settings, LogOut
} from 'lucide-react'

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-concrete-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-charcoal text-white shrink-0">
        <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Shiv Shakti Precast"
            width={36}
            height={36}
            className="w-9 h-9 object-contain rounded-full"
          />
          <div>
            <h1 className="text-lg font-bold leading-tight">Shiv Shakti</h1>
            <p className="text-xs text-concrete-500">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {adminNav.map(item => {
            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${active ? 'bg-white/10 text-white' : 'text-concrete-400 hover:text-white hover:bg-white/5'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-concrete-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-concrete-200 flex items-center px-6">
          <div className="flex items-center gap-2.5 lg:hidden">
            <Image
              src="/images/logo.png"
              alt="Shiv Shakti Precast"
              width={28}
              height={28}
              className="w-7 h-7 object-contain rounded-full"
            />
            <h2 className="text-sm font-semibold text-charcoal">Admin Panel</h2>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-xs text-concrete-500">Admin</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
